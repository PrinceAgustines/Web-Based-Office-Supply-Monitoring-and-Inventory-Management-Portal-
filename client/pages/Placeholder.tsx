import { PageHeader, Panel, Btn } from "@/components/wf";

export default function Placeholder({ title, notFound }: { title: string; notFound?: boolean }) {
  return (
    <>
      <PageHeader title={title} />
      <Panel className="border-dashed">
        <div className="py-12 text-center">
          <p className="text-sm text-neutral-600">{notFound ? "This record does not exist." : "This page has no content yet. Keep prompting to fill it in."}</p>
          <Btn to="/inventory" variant="outline" className="mt-4">Back to Inventory</Btn>
        </div>
      </Panel>
    </>
  );
}
