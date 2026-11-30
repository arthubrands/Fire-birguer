import { Reveal } from "./Reveal";

export function SectionTitle({
  eyebrow,
  title,
  text,
  align = "left",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}) {
  return (
    <Reveal className={`mb-10 flex flex-col gap-4 sm:mb-14 ${align === "center" ? "items-center text-center" : ""}`}>
      <span className="eyebrow">
        <span className="h-px w-8 bg-fire" />
        {eyebrow}
      </span>
      <h2 className="heading max-w-3xl">{title}</h2>
      {text && <p className="max-w-2xl text-lg text-smoke">{text}</p>}
      {children}
    </Reveal>
  );
}
