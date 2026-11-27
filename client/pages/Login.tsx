import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/AppLayout";
import { Btn, Field, inputCls } from "@/components/wf";
import { useStore } from "@/lib/store";

export default function Login() {
  const { user, login } = useStore();
  const nav = useNavigate();
  const loc = useLocation() as any;
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");
  if (user) return <Navigate to="/" replace />;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!u.trim() || !p) return setErr("Enter both username and password.");
    if (!login(u, p)) return setErr("Incorrect username or password.");
    nav(loc.state?.from || "/", { replace: true });
  };

  return (
    <div className="grid min-h-screen bg-neutral-100 lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-neutral-900 p-12 text-white lg:flex">
        <Logo dark />
        <div>
          <h1 className="max-w-md text-4xl font-extrabold leading-tight tracking-tight">Know what's in stock. Always.</h1>
          <p className="mt-4 max-w-md text-neutral-400">One shared inventory for the IT Department of Dalubhasaan ng Lungsod ng Lucena. Record stock-in and stock-out, and get warned before supplies run out.</p>
        </div>
        <p className="text-xs text-neutral-500">Dalubhasaan ng Lungsod ng Lucena · IT Department</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm rounded-lg border-2 border-neutral-300 bg-white p-8" noValidate>
          <div className="mb-6 lg:hidden"><Logo /></div>
          <h2 className="text-2xl font-bold">Student Assistant Login</h2>
          <p className="mb-6 mt-1 text-sm text-neutral-500">Sign in with your individual account.</p>
          <div className="space-y-4">
            <Field label="Username"><input className={inputCls} value={u} onChange={(e) => setU(e.target.value)} placeholder="e.g. sa.santos" autoComplete="username" /></Field>
            <Field label="Password"><input type="password" className={inputCls} value={p} onChange={(e) => setP(e.target.value)} placeholder="••••••••" autoComplete="current-password" /></Field>
            {err && <p role="alert" className="rounded-md border-2 border-neutral-900 bg-neutral-100 px-3 py-2 text-sm font-medium">{err}</p>}
            <Btn type="submit" className="w-full">Log in</Btn>
          </div>
          <div className="mt-6 rounded-md border-2 border-dashed border-neutral-300 p-3 text-xs text-neutral-600">
            <div className="mb-1 font-bold uppercase tracking-wider">Demo accounts</div>
            sa.santos · sa.reyes · sa.cruz<br />Password: assist123
          </div>
        </form>
      </div>
    </div>
  );
}
