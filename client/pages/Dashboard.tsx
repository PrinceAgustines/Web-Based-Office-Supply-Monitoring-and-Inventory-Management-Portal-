import { Link } from "react-router-dom";
import { AlertTriangle, Boxes, PackageCheck, PackageMinus, PackagePlus } from "lucide-react";
import { Btn, PageHeader, Panel, Table, TypeTag } from "@/components/wf";
import { isLow, useStore } from "@/lib/store";

export default function Dashboard() {
  const { supplies, txns, user } = useStore();
  const low = supplies.filter(isLow);
  const available = supplies.reduce((a, s) => a + s.qty, 0);
  const cards = [
    { label: "Total Supplies", value: supplies.length, sub: "item types", icon: Boxes },
    { label: "Available Stock", value: available, sub: "units on hand", icon: PackageCheck },
    { label: "Low-Stock Items", value: low.length, sub: "need replenishment", icon: AlertTriangle },
  ];
  return (
    <>
      <PageHeader
        title={`Welcome, ${user?.name.split(" ")[0]}`}
        desc="Overview of the shared office supply inventory."
        actions={<>
          <Btn to="/stock-in"><PackagePlus className="h-4 w-4" />Stock-In</Btn>
          <Btn to="/stock-out" variant="outline"><PackageMinus className="h-4 w-4" />Stock-Out</Btn>
        </>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="flex items-center gap-4 rounded-lg border-2 border-neutral-300 bg-white p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-neutral-200"><c.icon className="h-5 w-5" /></div>
            <div>
              <div className="text-3xl font-extrabold">{c.value}</div>
              <div className="text-sm font-semibold">{c.label}</div>
              <div className="text-xs text-neutral-500">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Low-stock notifications" className="xl:col-span-1" action={<Link to="/low-stock" className="text-xs font-semibold underline">View all</Link>}>
          {low.length === 0 ? <p className="text-sm text-neutral-500">All supplies are above minimum levels.</p> : (
            <ul className="space-y-3">
              {low.slice(0, 5).map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 rounded-md border-2 border-neutral-300 bg-neutral-50 p-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-neutral-500">{s.qty} left · min {s.min}</div>
                  </div>
                  <Link to="/stock-in" state={{ itemId: s.id }} className="shrink-0 rounded border-2 border-neutral-900 px-2 py-1 text-xs font-bold hover:bg-neutral-900 hover:text-white">Restock</Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Recent transactions" className="xl:col-span-2" action={<Link to="/transactions" className="text-xs font-semibold underline">View all</Link>}>
          <div className="-m-5">
            <Table head={["Date", "Item", "Type", "Qty", "User"]}>
              {txns.slice(0, 6).map((t) => (
                <tr key={t.id}><td className="whitespace-nowrap">{t.date}</td><td>{t.itemName}</td><td><TypeTag type={t.type} /></td><td className="font-semibold">{t.type === "IN" ? "+" : "-"}{t.qty}</td><td>{t.user}</td></tr>
              ))}
            </Table>
          </div>
        </Panel>
      </div>
    </>
  );
}
