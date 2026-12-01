"use client";

import { Bell, BellOff, Bike, ChefHat, Clock, KeyRound, Lock, LogOut, MapPin, RefreshCw, Store, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatBRL } from "@/lib/format";
import { Order, OrderStatus, statusInfo } from "@/lib/orders";
import { FlameMark, WhatsAppIcon } from "../BrandIcons";

type Phase = "checking" | "setup" | "login" | "ready";
type Filter = "abertos" | OrderStatus | "todos";

const POLL_MS = 15_000;
const OPEN: OrderStatus[] = ["novo", "preparo", "entrega"];

const filters: { id: Filter; label: string }[] = [
  { id: "abertos", label: "Em aberto" },
  { id: "novo", label: "Novos" },
  { id: "preparo", label: "Em preparo" },
  { id: "entrega", label: "Saiu / Pronto" },
  { id: "concluido", label: "Concluídos" },
  { id: "cancelado", label: "Cancelados" },
  { id: "todos", label: "Todos" },
];

const timeFmt = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });
const dayFmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });

const ago = (iso: string, now: number) => {
  const min = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
  if (min < 1) return "agora";
  if (min < 60) return `há ${min} min`;
  const h = Math.floor(min / 60);
  return h < 24 ? `há ${h}h${min % 60 ? ` ${min % 60}min` : ""}` : dayFmt.format(new Date(iso));
};

const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

/** Próxima etapa sugerida para cada pedido. */
function nextStep(o: Order): { to: OrderStatus; label: string } | null {
  switch (o.status) {
    case "novo":
      return { to: "preparo", label: "Começar preparo" };
    case "preparo":
      return { to: "entrega", label: o.mode === "entrega" ? "Saiu para entrega" : "Pronto para retirada" };
    case "entrega":
      return { to: "concluido", label: o.mode === "entrega" ? "Entregue" : "Retirado" };
    default:
      return null;
  }
}

/** Mensagem pronta para avisar o cliente da etapa. */
function customerWhatsApp(o: Order) {
  const digits = o.customer.phone.replace(/\D/g, "");
  const msg: Record<OrderStatus, string> = {
    novo: `Olá, ${o.customer.name}! Recebemos o seu pedido nº ${o.code} na Fire Burger. 🔥`,
    preparo: `Olá, ${o.customer.name}! Seu pedido nº ${o.code} já está na chapa. 🍔🔥`,
    entrega:
      o.mode === "entrega"
        ? `Olá, ${o.customer.name}! Seu pedido nº ${o.code} saiu para entrega. 🛵`
        : `Olá, ${o.customer.name}! Seu pedido nº ${o.code} está pronto para retirada. ✅`,
    concluido: `Obrigado, ${o.customer.name}! Esperamos que tenha gostado do pedido nº ${o.code}. 🧡`,
    cancelado: `Olá, ${o.customer.name}. Sobre o pedido nº ${o.code}: `,
  };
  return `https://wa.me/55${digits}?text=${encodeURIComponent(msg[o.status ?? "novo"])}`;
}

/** Bipe curto de novo pedido (gerado no navegador, sem arquivo de áudio). */
function beep() {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.22].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.18);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.2);
    });
    setTimeout(() => ctx.close(), 800);
  } catch {
    /* sem áudio */
  }
}

export function AdminPanel() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [storage, setStorage] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [busy, setBusy] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadError, setLoadError] = useState("");
  const [lastSync, setLastSync] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [filter, setFilter] = useState<Filter>("abertos");
  const [sound, setSound] = useState(true);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [confirmCancel, setConfirmCancel] = useState<string | null>(null);
  const seen = useRef<Set<string> | null>(null);

  // situação inicial
  useEffect(() => {
    fetch("/api/admin/login", { cache: "no-store" })
      .then((r) => r.json())
      .then((s) => {
        setStorage(Boolean(s.storage));
        setPhase(!s.configured ? "setup" : s.loggedIn ? "ready" : "login");
      })
      .catch(() => setPhase("login"));
    try {
      setSound(localStorage.getItem("fb-panel-sound") !== "off");
    } catch {
      /* ignore */
    }
  }, []);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/admin/orders", { cache: "no-store" });
      if (r.status === 401) return setPhase("login");
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Erro ao carregar");
      const list: Order[] = j.orders ?? [];
      // destaca e avisa pedidos que chegaram desde a última atualização
      const codes = new Set(list.map((o) => o.code));
      if (seen.current) {
        const arrived = list.filter((o) => !seen.current!.has(o.code)).map((o) => o.code);
        if (arrived.length) {
          setFresh((f) => new Set([...f, ...arrived]));
          if (sound) beep();
        }
      }
      seen.current = codes;
      setOrders(list);
      setLoadError(j.warning ?? "");
      setLastSync(Date.now());
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : "Erro ao carregar");
    }
  }, [sound]);

  useEffect(() => {
    if (phase !== "ready") return;
    load();
    const t = setInterval(load, POLL_MS);
    const c = setInterval(() => setNow(Date.now()), 30_000);
    return () => {
      clearInterval(t);
      clearInterval(c);
    };
  }, [phase, load]);

  // contador de novos pedidos na aba do navegador
  const newCount = orders.filter((o) => o.status === "novo").length;
  useEffect(() => {
    document.title = newCount ? `(${newCount}) Novos pedidos — Fire Burger` : "Painel de pedidos — Fire Burger";
  }, [newCount]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setLoginError("");
    try {
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      if (r.ok) {
        setPassword("");
        setPhase("ready");
      } else setLoginError((await r.json()).error ?? "Não foi possível entrar.");
    } catch {
      setLoginError("Sem conexão. Tente de novo.");
    }
    setBusy(false);
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" }).catch(() => null);
    seen.current = null;
    setOrders([]);
    setPhase("login");
  };

  const changeStatus = async (code: string, status: OrderStatus) => {
    const before = orders;
    setOrders((list) => list.map((o) => (o.code === code ? { ...o, status } : o)));
    setFresh((f) => {
      const n = new Set(f);
      n.delete(code);
      return n;
    });
    setConfirmCancel(null);
    try {
      const r = await fetch(`/api/admin/orders/${code}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status }) });
      if (r.status === 401) return setPhase("login");
      if (!r.ok) throw new Error();
    } catch {
      setOrders(before);
      setLoadError("Não foi possível mudar a etapa. Tente de novo.");
    }
  };

  const toggleSound = () => {
    setSound((s) => {
      try {
        localStorage.setItem("fb-panel-sound", s ? "off" : "on");
      } catch {
        /* ignore */
      }
      if (!s) beep();
      return !s;
    });
  };

  const stats = useMemo(() => {
    const today = orders.filter((o) => isToday(o.createdAt) && o.status !== "cancelado");
    const revenue = today.reduce((s, o) => s + o.total, 0);
    return {
      count: today.length,
      revenue,
      open: orders.filter((o) => OPEN.includes(o.status ?? "novo")).length,
      ticket: today.length ? revenue / today.length : 0,
    };
  }, [orders]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { todos: orders.length, abertos: 0 };
    for (const o of orders) {
      const s = o.status ?? "novo";
      c[s] = (c[s] ?? 0) + 1;
      if (OPEN.includes(s)) c.abertos++;
    }
    return c;
  }, [orders]);

  const visible = orders.filter((o) => (filter === "todos" ? true : filter === "abertos" ? OPEN.includes(o.status ?? "novo") : o.status === filter));

  // ---------------- telas de acesso ----------------
  if (phase === "checking") {
    return (
      <main className="grid min-h-[100svh] place-items-center bg-coal">
        <FlameMark className="h-14 w-14 animate-pulse" />
      </main>
    );
  }

  if (phase === "setup" || phase === "login") {
    return (
      <main className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-coal p-5">
        <div className="absolute -right-40 -top-20 h-[30rem] w-[30rem] animate-flicker rounded-full bg-fire/20 blur-[120px]" />
        <div className="relative w-full max-w-sm rounded-[2rem] border border-white/10 bg-graphite p-7 shadow-2xl [animation:sheet_.5s_ease]">
          <div className="mb-6 flex items-center gap-3">
            <FlameMark className="h-11 w-11" />
            <div>
              <p className="font-display text-2xl leading-none">
                FIRE <span className="text-fire">BURGER</span>
              </p>
              <p className="text-sm text-smoke">Painel de pedidos</p>
            </div>
          </div>

          {phase === "setup" ? (
            <div className="space-y-3 text-[15px] text-white/80" data-testid="panel-setup">
              <p className="flex items-center gap-2 font-bold text-white">
                <KeyRound className="h-5 w-5 text-fire" /> Falta criar a senha do painel
              </p>
              <p>
                Na Vercel, abra o projeto → <b>Settings</b> → <b>Environment Variables</b> e adicione:
              </p>
              <p className="rounded-xl bg-coal p-3 font-mono text-sm">
                Nome: <span className="text-fire">ADMIN_PASSWORD</span>
                <br />
                Valor: a senha que você quiser (mín. 6 caracteres)
              </p>
              <p>Depois, faça um novo deploy (Deployments → ⋯ → Redeploy).</p>
            </div>
          ) : (
            <form onSubmit={login} className="space-y-4" data-testid="panel-login">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">Senha</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`field ${loginError ? "field-error" : ""}`}
                  autoFocus
                  data-testid="panel-password"
                />
              </label>
              {loginError && <p className="text-sm text-ember">{loginError}</p>}
              <button type="submit" disabled={busy || !password} className="btn-primary w-full" data-testid="panel-enter">
                <Lock className="h-4 w-4" /> {busy ? "Entrando…" : "Entrar"}
              </button>
            </form>
          )}
        </div>
      </main>
    );
  }

  // ---------------- painel ----------------
  return (
    <main className="min-h-[100svh] bg-coal pb-16">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-ink/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <FlameMark className="h-10 w-10" />
            <div className="leading-tight">
              <p className="font-display text-xl">
                FIRE <span className="text-fire">BURGER</span>
              </p>
              <p className="flex items-center gap-1.5 text-xs text-smoke">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Ao vivo{lastSync ? ` · atualizado às ${timeFmt.format(lastSync)}` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={load} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-fire hover:text-fire" aria-label="Atualizar agora">
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={`grid h-10 w-10 place-items-center rounded-full border ${sound ? "border-fire/50 text-fire" : "border-white/10 text-smoke"}`}
              aria-label={sound ? "Desligar som de novo pedido" : "Ligar som de novo pedido"}
              aria-pressed={sound}
            >
              {sound ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
            </button>
            <button type="button" onClick={logout} className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-sm font-semibold hover:border-ember hover:text-ember">
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {(!storage || loadError) && (
          <p className="mt-5 rounded-2xl border border-ember/40 bg-ember/10 p-4 text-sm" data-testid="panel-warning">
            {loadError || "Armazenamento de pedidos não configurado na Vercel."}
          </p>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" data-testid="panel-stats">
          {[
            ["Pedidos hoje", String(stats.count)],
            ["Faturamento hoje", formatBRL(stats.revenue)],
            ["Em aberto", String(stats.open)],
            ["Ticket médio", formatBRL(stats.ticket)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-white/[0.07] bg-graphite p-4">
              <dt className="text-sm text-smoke">{k}</dt>
              <dd className="mt-1 font-display text-3xl text-fire">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`flex-none rounded-full px-4 py-2 text-sm font-bold transition ${filter === f.id ? "bg-fire text-ink" : "bg-white/5 text-white/75 hover:bg-white/10"}`}
              data-testid={`panel-filter-${f.id}`}
            >
              {f.label} <span className="ml-1 opacity-60">{counts[f.id] ?? 0}</span>
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border border-dashed border-white/10 p-10 text-center text-smoke" data-testid="panel-empty">
            {orders.length === 0 ? "Nenhum pedido ainda. Assim que um cliente finalizar pelo site, ele aparece aqui." : "Nenhum pedido nesta etapa."}
          </div>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-testid="panel-orders">
            {visible.map((o) => {
              const status = o.status ?? "novo";
              const next = nextStep(o);
              const isFresh = fresh.has(o.code);
              return (
                <li
                  key={o.code}
                  className={`cart-in flex flex-col overflow-hidden rounded-3xl border bg-graphite ${isFresh ? "border-fire shadow-[0_0_0_4px_rgba(245,181,27,0.2)]" : "border-white/[0.07]"}`}
                  data-testid="panel-order"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-white/5 p-4">
                    <div>
                      <p className="font-display text-2xl tracking-wider">
                        Nº <span className="text-fire">{o.code}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-sm text-smoke">
                        <Clock className="h-3.5 w-3.5" /> {timeFmt.format(new Date(o.createdAt))} · {ago(o.createdAt, now)}
                      </p>
                    </div>
                    <span className="rounded-full px-3 py-1 text-xs font-extrabold text-ink" style={{ background: statusInfo[status].color }} data-testid="panel-status">
                      {statusInfo[status].label}
                    </span>
                  </div>

                  <div className="flex-1 space-y-4 p-4 text-[15px]">
                    <div>
                      <p className="font-bold">{o.customer.name}</p>
                      <a href={customerWhatsApp(o)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-fire hover:underline">
                        <WhatsAppIcon className="h-4 w-4" /> {o.customer.phone}
                      </a>
                    </div>

                    <p className="flex items-start gap-2 rounded-xl bg-coal p-3 text-sm">
                      {o.mode === "entrega" ? <Bike className="mt-0.5 h-4 w-4 flex-none text-fire" /> : <Store className="mt-0.5 h-4 w-4 flex-none text-fire" />}
                      <span>
                        {o.mode === "entrega" && o.address ? (
                          <>
                            <b>Entrega:</b> {o.address.street}, {o.address.number} — {o.address.district}
                            {o.address.complement && <> · {o.address.complement}</>}
                            {o.address.reference && <span className="block text-smoke">Ref.: {o.address.reference}</span>}
                          </>
                        ) : (
                          <b>Retirada no balcão</b>
                        )}
                      </span>
                    </p>

                    <ul className="space-y-2">
                      {o.items.map((it, i) => (
                        <li key={i} className="flex justify-between gap-3">
                          <span>
                            <b>{it.qty}x</b> {it.name}
                            {it.addons.length > 0 && <span className="block text-sm text-smoke">+ {it.addons.map((a) => `${a.qty}x ${a.name}`).join(", ")}</span>}
                            {it.notes && <span className="block text-sm font-semibold text-fire">Obs.: {it.notes}</span>}
                          </span>
                          <span className="whitespace-nowrap text-smoke">{formatBRL(it.lineTotal)}</span>
                        </li>
                      ))}
                    </ul>

                    {o.notes && <p className="rounded-xl border border-fire/30 bg-fire/10 p-3 text-sm">📝 {o.notes}</p>}

                    <div className="flex items-end justify-between border-t border-dashed border-white/10 pt-3">
                      <span className="text-sm text-smoke">
                        {o.payment}
                        {o.changeFor ? ` · troco p/ ${formatBRL(o.changeFor)} (${formatBRL(o.changeFor - o.total)})` : ""}
                        {o.mode === "entrega" && <span className="block">Entrega {formatBRL(o.deliveryFee)}</span>}
                      </span>
                      <span className="whitespace-nowrap font-display text-2xl text-fire">{formatBRL(o.total)}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-white/5 p-4">
                    {next && (
                      <button type="button" onClick={() => changeStatus(o.code, next.to)} className="btn-primary flex-1 !px-4 !py-3 text-sm" data-testid="panel-next">
                        {next.to === "preparo" ? <ChefHat className="h-4 w-4" /> : next.to === "entrega" ? <Bike className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                        {next.label}
                      </button>
                    )}
                    {status !== "cancelado" && status !== "concluido" && (
                      confirmCancel === o.code ? (
                        <span className="flex flex-1 gap-2">
                          <button type="button" onClick={() => changeStatus(o.code, "cancelado")} className="flex-1 rounded-full bg-ember px-4 py-3 text-sm font-bold" data-testid="panel-cancel-confirm">
                            Confirmar cancelamento
                          </button>
                          <button type="button" onClick={() => setConfirmCancel(null)} className="grid w-11 place-items-center rounded-full border border-white/10" aria-label="Não cancelar">
                            <X className="h-4 w-4" />
                          </button>
                        </span>
                      ) : (
                        <button type="button" onClick={() => setConfirmCancel(o.code)} className="rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-smoke hover:border-ember hover:text-ember" data-testid="panel-cancel">
                          Cancelar
                        </button>
                      )
                    )}
                    {(status === "cancelado" || status === "concluido") && (
                      <button type="button" onClick={() => changeStatus(o.code, "novo")} className="rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-smoke hover:border-fire hover:text-fire">
                        Reabrir
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
