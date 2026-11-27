import { Download, Printer } from "lucide-react";
import { Btn, PageHeader, Panel, StatusTag, Table } from "@/components/wf";
import { isLow, useStore } from "@/lib/store";

export default function Reports() {
  const { supplies } = useStore();
  const low = supplies.filter(isLow);
  const exportCsv = () => {
    const csv = ["Item,Category,Quantity,Minimum,Status", ...supplies.map((s) => `"${s.name}",${s.category},${s.qty},${s.min},${isLow(s) ? "Low" : "OK"}`)].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "inventory-report.csv";
    a.click();
  };
  return (
    <>
      <PageHeader title="Inventory Reports" desc={`Generated ${new Date().toLocaleDateString()}`}
        actions={<><Btn variant="outline" onClick={exportCsv} className="print:hidden"><Download className="h-4 w-4" />Export CSV</Btn><Btn onClick={() => window.print()} className="print:hidden"><Printer className="h-4 w-4" />Print</Btn></>} />
      <div className="space-y-6">
        <Panel title="Inventory summary report">
          <div className="-m-5"><Table head={["Item Name", "Category", "Quantity", "Min. Level", "Status"]}>
            {supplies.map((s) => <tr key={s.id}><td className="font-semibold">{s.name}</td><td>{s.category}</td><td>{s.qty}</td><td>{s.min}</td><td><StatusTag s={s} /></td></tr>)}
          </Table></div>
        </Panel>
        <Panel title="Low-stock report">
          <div className="-m-5"><Table head={["Item Name", "Quantity", "Min. Level", "Shortfall"]} empty={low.length === 0}>
            {low.map((s) => <tr key={s.id}><td className="font-semibold">{s.name}</td><td>{s.qty}</td><td>{s.min}</td><td>{Math.max(s.min - s.qty, 0)}</td></tr>)}
          </Table></div>
        </Panel>
      </div>
    </>
  );
}
