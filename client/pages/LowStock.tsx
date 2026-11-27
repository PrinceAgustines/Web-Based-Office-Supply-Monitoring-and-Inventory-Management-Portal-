import { AlertTriangle, PackagePlus } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader, Panel, Table } from "@/components/wf";
import { isLow, useStore } from "@/lib/store";

export default function LowStock() {
  const { supplies } = useStore();
  const low = supplies.filter(isLow).sort((a, b) => a.qty - a.min - (b.qty - b.min));
  return (
    <>
      <PageHeader title="Low-Stock Alerts" desc="Supplies at or below their minimum stock level." />
      {low.length > 0 && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border-2 border-neutral-900 bg-white p-4">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <p className="text-sm font-semibold">{low.length} item{low.length > 1 ? "s" : ""} need replenishment.</p>
        </div>
      )}
      <Panel>
        <div className="-m-5">
          <Table head={["Item Name", "Available Qty", "Min. Stock Level", "Action Needed", ""]} empty={low.length === 0}>
            {low.map((s) => (
              <tr key={s.id}>
                <td className="font-semibold">{s.name}</td>
                <td className="font-bold">{s.qty}</td>
                <td>{s.min}</td>
                <td><span className="inline-block rounded border-2 border-neutral-900 px-2 py-0.5 text-xs font-bold uppercase">{s.qty === 0 ? "Out of stock" : "Replenish"}</span></td>
                <td><Link to="/stock-in" state={{ itemId: s.id }} className="inline-flex items-center gap-1 text-sm font-semibold underline"><PackagePlus className="h-4 w-4" />Stock-In</Link></td>
              </tr>
            ))}
          </Table>
        </div>
      </Panel>
      <p className="mt-4 text-sm text-neutral-500">Change thresholds in <Link to="/inventory" className="font-semibold underline">Inventory</Link> by editing an item's minimum stock level.</p>
    </>
  );
}
