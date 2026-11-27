import { LogOut } from "lucide-react";
import { Btn, PageHeader, Panel } from "@/components/wf";
import { useStore } from "@/lib/store";

export default function Account() {
  const { user, logout, txns } = useStore();
  if (!user) return null;
  const mine = txns.filter((t) => t.user === user.name).length;
  const rows = [["Full name", user.name], ["Username", user.username], ["Role", user.role], ["Email", user.email], ["Transactions recorded", String(mine)]];
  return (
    <>
      <PageHeader title="My Account" desc="Your Student Assistant account details." />
      <Panel className="max-w-2xl">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-300 text-2xl font-bold">{user.name[0]}</div>
          <div><div className="text-lg font-bold">{user.name}</div><div className="text-sm text-neutral-500">{user.role}</div></div>
        </div>
        <dl className="divide-y-2 divide-neutral-200 border-y-2 border-neutral-200">
          {rows.map(([k, v]) => <div key={k} className="grid grid-cols-3 gap-3 py-3 text-sm"><dt className="font-semibold text-neutral-600">{k}</dt><dd className="col-span-2">{v}</dd></div>)}
        </dl>
        <Btn variant="outline" onClick={logout} className="mt-6"><LogOut className="h-4 w-4" />Log out</Btn>
      </Panel>
    </>
  );
}
