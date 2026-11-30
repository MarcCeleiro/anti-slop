export function Widgets({ total, onOpen }: { total: number; onOpen: () => void }) {
  return (
    <section className="py-16">
      <div className="rounded-lg bg-amber-50 p-4">The export runs at night and the file arrives by email.</div>
      <h2 className="text-3xl font-semibold">Invoices this month</h2>
      <p className="text-4xl tabular-nums">{total}</p>
      <a href="/invoices">See all invoices</a>
      <a href="https://example.org/help" target="_blank" rel="noreferrer">Help centre ↗</a>
      <button type="button" aria-label="Open settings" onClick={onOpen}><svg aria-hidden="true" /></button>
    </section>
  );
}
