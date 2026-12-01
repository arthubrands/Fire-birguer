import { adminConfigured, checkPassword, clearedCookie, isAdmin, json, sessionCookie } from "@/lib/server/auth";
import { storeConfigured } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Situação do painel: senha configurada? já está logado? */
export async function GET(req: Request) {
  return json({ configured: adminConfigured(), storage: storeConfigured(), loggedIn: isAdmin(req) });
}

/** Entrar com a senha. */
export async function POST(req: Request) {
  if (!adminConfigured()) return json({ error: "Defina ADMIN_PASSWORD na Vercel para ativar o painel." }, 503);
  let password: unknown;
  try {
    password = (await req.json())?.password;
  } catch {
    password = undefined;
  }
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 700)); // atrasa tentativas de adivinhar a senha
    return json({ error: "Senha incorreta." }, 401);
  }
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie() });
}

/** Sair. */
export async function DELETE() {
  return json({ ok: true }, 200, { "Set-Cookie": clearedCookie });
}
