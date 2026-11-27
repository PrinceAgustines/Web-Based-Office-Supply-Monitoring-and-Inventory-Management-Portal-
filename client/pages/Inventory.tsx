import { useState } from "react";
import { Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Btn, PageHeader, Panel, StatusTag, Table, inputCls } from "@/components/wf";
import { CATEGORIES, useStore } from "@/lib/store";

export default function Inventory() {
  const { supplies, deleteSupply } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [status, setStatus] = useState("");
  const rows = supplies.filter((s) =>
    s.name.toLowerCase().includes(q.toLowerCase()) && (!cat || s.category === cat) &&
    (!status || (status === "low" ? s.qty <= s.min : s.qty > s.min)));
  const iconBtn = "rounded-md border-2 border-neutral-300 p-1.5 hover:bg-neutral-100";
  return (
    <>
      <PageHeader title="Inventory" desc="All office supplies in the shared inventory." actions={<Btn to="/inventory/new"><Plus className="h-4 w-4" />Add supply</Btn>} />
      <Panel>
        <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_180px_180px]">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-neutral-400" />
            <input className={inputCls + " pl-9"} placeholder="Search item name" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
          </div>
          <select className={inputCls} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
            <option value="">All categories</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className={inputCls} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
            <option value="">All status</option><option value="low">Low stock</option><option value="ok">In stock</option>
          </select>
        </div>
        <div className="-mx-5 -mb-5 border-t-2 border-neutral-200">
          <Table head={["Item Name", "Category", "Available Qty", "Min. Stock Level", "Status", "Actions"]} empty={rows.length === 0}>
            {rows.map((s) => (
              <tr key={s.id}>
                <td className="font-semibold">{s.name}</td><td>{s.category}</td><td>{s.qty}</td><td>{s.min}</td><td><StatusTag s={s} /></td>
                <td>
                  <div className="flex gap-1.5">
                    <Btn to={`/inventory/${s.id}`} variant="ghost" className={iconBtn + " h-auto px-1.5"} aria-label="View"><Eye className="h-4 w-4" /></Btn>
                    <Btn to={`/inventory/${s.id}/edit`} variant="ghost" className={iconBtn + " h-auto px-1.5"} aria-label="Edit"><Pencil className="h-4 w-4" /></Btn>
                    <button className={iconBtn} aria-label="Delete" onClick={() => confirm(`Delete "${s.name}"? This cannot be undone.`) && deleteSupply(s.id)}><Trash2 className="h-4 w-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        </div>
      </Panel>
    </>
  );
}
