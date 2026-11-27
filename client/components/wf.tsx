import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Supply } from "@/lib/store";

export const inputCls =
  "h-10 w-full rounded-md border-2 border-neutral-300 bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10";

export function PageHeader({ title, desc, actions }: { title: string; desc?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">{title}</h1>
        {desc && <p className="mt-1 text-sm text-neutral-500">{desc}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-lg border-2 border-neutral-300 bg-white", className)}>
      {title && (
        <header className="flex items-center justify-between border-b-2 border-neutral-200 px-5 py-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-700">{title}</h2>
          {action}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

const btnBase =
  "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 disabled:opacity-50";
const variants = {
  primary: "border-2 border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-700",
  outline: "border-2 border-neutral-400 bg-white text-neutral-900 hover:bg-neutral-100",
  ghost: "border-2 border-transparent text-neutral-700 hover:bg-neutral-100",
};
export function Btn({ to, variant = "primary", className, ...rest }: any) {
  const cls = cn(btnBase, variants[variant as keyof typeof variants], className);
  return to ? <Link to={to} className={cls} {...rest} /> : <button className={cls} {...rest} />;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-neutral-800">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
    </label>
  );
}

export function Table({ head, children, empty }: { head: string[]; children: ReactNode; empty?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-2 border-neutral-300 bg-neutral-100 text-xs uppercase tracking-wider text-neutral-600">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-bold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-200 [&_td]:px-4 [&_td]:py-3">{children}</tbody>
      </table>
      {empty && <p className="py-10 text-center text-sm text-neutral-500">No records found.</p>}
    </div>
  );
}

export function StatusTag({ s }: { s: Supply }) {
  const out = s.qty === 0;
  const low = s.qty <= s.min;
  return (
    <span
      className={cn(
        "inline-block rounded border-2 px-2 py-0.5 text-xs font-bold uppercase",
        out ? "border-neutral-900 bg-neutral-900 text-white" : low ? "border-neutral-900 bg-white text-neutral-900" : "border-neutral-300 text-neutral-500",
      )}
    >
      {out ? "Out of stock" : low ? "Low stock" : "In stock"}
    </span>
  );
}

export function TypeTag({ type }: { type: "IN" | "OUT" }) {
  return (
    <span className={cn("inline-block rounded border-2 px-2 py-0.5 text-xs font-bold", type === "IN" ? "border-neutral-400 text-neutral-700" : "border-neutral-900 bg-neutral-900 text-white")}>
      {type === "IN" ? "STOCK-IN" : "STOCK-OUT"}
    </span>
  );
}
