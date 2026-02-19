function Features() {
  const items = [
    {
      title: 'Diet generation engine',
      body: 'Goal, budget, timing and diet type aware Indian meal plans tuned for lifters.'
    },
    {
      title: 'PDF + email ready',
      body: 'Instant, clean PDFs and inbox delivery for quick reference at home or gym.'
    },
    {
      title: 'Plan history',
      body: 'See how your meals evolved as your bodyweight, goals and training changed.'
    },
    {
      title: 'Preference smart',
      body: 'Takes likes, dislikes and allergies into account to avoid food fatigue.'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-semibold mb-2">Product features</h1>
        <p className="text-sm text-textSecondary max-w-2xl">
          NutriForge is a focused toolkit for Indian strength athletes. Everything we ship
          is built around sustainable, gym-friendly eating.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {items.map((f) => (
          <div
            key={f.title}
            className="bg-card border border-accent/60 rounded-2xl p-5 text-sm"
          >
            <h2 className="font-semibold mb-1">{f.title}</h2>
            <p className="text-textSecondary">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;

