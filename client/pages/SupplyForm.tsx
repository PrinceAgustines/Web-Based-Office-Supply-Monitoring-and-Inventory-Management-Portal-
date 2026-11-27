import { FormEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Btn, Field, PageHeader, Panel, StatusTag, inputCls } from "@/components/wf";
import { CATEGORIES, useStore } from "@/lib/store";
import Placeholder from "./Placeholder";

export default function SupplyForm({ mode }: { mode: "new" | "edit" | "view" }) {
  const { id } = useParams();
  const { supplies, addSupply, updateSupply } = useStore();
  const nav = useNavigate();
  const existing = supplies.find((s) => s.id === id);
  const [f, setF] = useState({
    name: existing?.name ?? "", category: existing?.category ?? "", description: existing?.description ?? "",
    qty: existing ? String(existing.qty) : "", min: existing ? String(existing.min) : "",
  });
  const [err, setErr] = useState("");
  if (mode !== "new" && !existing) return <Placeholder title="Supply not found" notFound />;
  const ro = mode === "view";
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const qty = Number(f.qty), min = Number(f.min);
    if (!f.name.trim() || !f.category) return setErr("Supply name and category are required.");
    if (f.qty === "" || f.min === "" || !Number.isInteger(qty) || !Number.isInteger(min) || qty < 0 || min < 0)
      return setErr("Quantity and minimum stock level must be whole numbers of 0 or more.");
    const data = { name: f.name.trim(), category: f.category, description: f.description.trim(), qty, min };
    mode === "new" ? addSupply(data) : updateSupply(id!, data);
    nav("/inventory");
  };

  return (
    <>
      <PageHeader title={mode === "new" ? "Add Supply" : mode === "edit" ? "Edit Supply" : "Supply Details"} desc={ro ? undefined : "Fields marked * are required."}
        actions={ro && existing ? <Btn to={`/inventory/${id}/edit`}>Edit</Btn> : undefined} />
      <Panel className="max-w-3xl">
        <form onSubmit={submit} className="space-y-5" noValidate>
          <Field label="Supply name *"><input className={inputCls} value={f.name} onChange={set("name")} disabled={ro} placeholder="e.g. Bond Paper A4" /></Field>
          <Field label="Category *">
            <select className={inputCls} value={f.category} onChange={set("category")} disabled={ro}>
              <option value="">Select category</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Description"><textarea className={inputCls + " h-24 py-2"} value={f.description} onChange={set("description")} disabled={ro} placeholder="Size, unit, notes" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Current quantity *"><input type="number" min={0} className={inputCls} value={f.qty} onChange={set("qty")} disabled={ro} /></Field>
            <Field label="Minimum stock level *" hint="An alert appears when quantity reaches this level."><input type="number" min={0} className={inputCls} value={f.min} onChange={set("min")} disabled={ro} /></Field>
          </div>
          {ro && existing && <div className="flex items-center gap-2 text-sm font-semibold">Status: <StatusTag s={existing} /></div>}
          {err && <p role="alert" className="rounded-md border-2 border-neutral-900 bg-neutral-100 px-3 py-2 text-sm font-medium">{err}</p>}
          <div className="flex gap-3 border-t-2 border-neutral-200 pt-5">
            {!ro && <Btn type="submit">Save</Btn>}
            <Btn type="button" variant="outline" onClick={() => nav("/inventory")}>{ro ? "Back" : "Cancel"}</Btn>
          </div>
        </form>
      </Panel>
    </>
  );
}
