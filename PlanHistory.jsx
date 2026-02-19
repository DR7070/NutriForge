function PlanHistory() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
      <h1 className="text-2xl font-heading font-semibold mb-1">Plan history</h1>
      <p className="text-sm text-textSecondary mb-4">
        This is a placeholder UI for listing previous plans once you store them in the
        backend. For now it simply shows an empty state.
      </p>
      <div className="bg-card border border-accent/60 rounded-2xl p-8 text-center text-sm text-textSecondary">
        No saved plans yet. Generate a new plan from the Get Plan flow and later you can
        surface them here.
      </div>
    </div>
  );
}

export default PlanHistory;

