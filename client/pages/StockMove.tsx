import { FormEvent, useState } from "react";
import { useLocation } from "react-router-dom";
import { Btn, Field, PageHeader, Panel, Table, inputCls } from "@/components/wf";
import { today, useStore } from "@/lib/store";

export default function StockMove({ type }: { type: "IN" | "OUT" }) {
  const { supplies, txns, move, user } = useStore();
  const loc = useLocation() as any;
  const isIn = type === "IN";
  const [itemId, setItemId] = useState<string>(loc.state?.itemId ?? "");
  const [qty, setQty] = useState("");
  const [date, setDate] = useState(today());
  const [remarks, setRemarks] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const item = supplies.find((s) => s.id === itemId);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOk("");
    if (!remarks.trim() && !isIn) return setErr("Please enter the purpose of release.");
    const r = move(type, itemId, Number(qty), date, remarks);
    if (r) return setErr(r);
    setErr("");
    setOk(`Saved. ${item?.name} is now ${item!.qty + (isIn ? 1 : -1) * Number(qty)} in stock.`);
    setQty(""); setRemarks("");
  };

  return (
    <>
      <PageHeader key={type} title={isIn ? "Stock-In" : "Stock-Out"} desc={isIn ? "Record supplies received. Quantities update automatically." : "Record supplies released. Stock can't go below zero."} />
      <div className="grid gap-6 xl:grid-cols-5">
        <Panel title={isIn ? "New stock-in" : "New stock-out"} className="xl:col-span-3">
          <form key={type} onSubmit={submit} className="space-y-5" noValidate>
            <Field label="Supply item *">
              <select className={inputCls} value={itemId} onChange={(e) => { setItemId(e.target.value); setOk(""); }}>
                <option value="">Select supply item</option>{supplies.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </Field>
            {item && (
              <div className="flex items-center justify-between rounded-md border-2 border-dashed border-neutral-300 bg-neutral-50 px-4 py-3 text-sm">
                <span className="text-neutral-600">Current available quantity</span>
                <span className="text-xl font-extrabold">{item.qty}</span>
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={isIn ? "Received quantity *" : "Released quantity *"}><input type="number" min={1} className={inputCls} value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" /></Field>
              <Field label="Date *"><input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} /></Field>
            </div>
            <Field label={isIn ? "Remarks" : "Purpose / remarks *"}><textarea className={inputCls + " h-24 py-2"} value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder={isIn ? "e.g. Monthly delivery" : "e.g. Requested by Registrar"} /></Field>
            <p className="text-xs text-neutral-500">Recorded by: <b>{user?.name}</b> (automatic)</p>
            {err && <p role="alert" className="rounded-md border-2 border-neutral-900 bg-neutral-100 px-3 py-2 text-sm font-medium">{err}</p>}
            {ok && <p role="status" className="rounded-md border-2 border-neutral-400 bg-neutral-100 px-3 py-2 text-sm font-medium">{ok}</p>}
            <Btn type="submit">{isIn ? "Save Stock-In Transaction" : "Save Stock-Out Transaction"}</Btn>
          </form>
        </Panel>
        <Panel title="Latest of this type" className="xl:col-span-2">
          <div className="-m-5">
            <Table head={["Date", "Item", "Qty"]}>
              {txns.filter((t) => t.type === type).slice(0, 5).map((t) => <tr key={t.id}><td className="whitespace-nowrap">{t.date}</td><td>{t.itemName}</td><td className="font-semibold">{t.qty}</td></tr>)}
            </Table>
          </div>
        </Panel>
      </div>
    </>
  );
}
