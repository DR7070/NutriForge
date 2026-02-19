function AdminPanel() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-2xl font-heading font-semibold mb-1">Admin panel (UI)</h1>
      <p className="text-sm text-textSecondary max-w-2xl">
        Lightweight shell for a future admin experience – think user overviews, plan
        counts, and affiliate sections. Currently static and safe; it does not touch your
        backend.
      </p>
      <div className="grid md:grid-cols-3 gap-4 text-sm">
        <div className="bg-card border border-accent/60 rounded-2xl p-4">
          <div className="text-textSecondary text-xs mb-1">Total users</div>
          <div className="text-xl font-heading">—</div>
        </div>
        <div className="bg-card border border-accent/60 rounded-2xl p-4">
          <div className="text-textSecondary text-xs mb-1">Plans generated</div>
          <div className="text-xl font-heading">—</div>
        </div>
        <div className="bg-card border border-accent/60 rounded-2xl p-4">
          <div className="text-textSecondary text-xs mb-1">Active Pro members</div>
          <div className="text-xl font-heading">—</div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;

