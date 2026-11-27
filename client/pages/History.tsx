import { useState } from "react";
import { Search } from "lucide-react";
import { PageHeader, Panel, Table, TypeTag, inputCls } from "@/components/wf";
import { useStore } from "@/lib/store";

export default function History() {
  const { txns } = useStore();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const rows = txns.filter((t) => t.itemName.toLowerCase().includes(q.toLowerCase()) && (!type || t.type === type) && (!from || t.date >= from) && (!to || t.date <= to));
  return (
    <>
      <PageHeader title="Transaction History" desc="All incoming and outgoing inventory transactions." />
      <Panel>
        <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-neutral-400" /><input className={inputCls + " pl-9"} placeholder="Search item" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" /></div>
          <select className={inputCls} value={type} onChange={(e) => setType(e.target.value)} aria-label="Type"><option value="">All types</option><option value="IN">Stock-In</option><option value="OUT">Stock-Out</option></select>
          <input type="date" className={inputCls} value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" />
          <input type="date" className={inputCls} value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" />
        </div>
        <div className="-mx-5 -mb-5 border-t-2 border-neutral-200">
          <Table head={["Date", "Item Name", "Type", "Quantity", "Remarks", "Responsible User"]} empty={rows.length === 0}>
            {rows.map((t) => <tr key={t.id}><td className="whitespace-nowrap">{t.date}</td><td className="font-semibold">{t.itemName}</td><td><TypeTag type={t.type} /></td><td>{t.type === "IN" ? "+" : "-"}{t.qty}</td><td>{t.remarks}</td><td>{t.user}</td></tr>)}
          </Table>
        </div>
      </Panel>
    </>
  );
}
