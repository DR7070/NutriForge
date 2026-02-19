function Pricing() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-heading font-semibold text-center mb-2">
        Pricing
      </h1>
      <p className="text-sm text-textSecondary text-center mb-10 max-w-2xl mx-auto">
        Start free, upgrade when you&apos;re ready for deeper insights, plan history and
        premium coaching overlays.
      </p>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-card border border-accent/60 rounded-2xl p-6 flex flex-col">
          <h2 className="text-lg font-semibold mb-1">Free</h2>
          <p className="text-xs text-textSecondary mb-4">
            One-off Indian gym diet plan, great for trying NutriForge.
          </p>
          <div className="text-2xl font-heading mb-4">₹0</div>
          <ul className="text-xs text-textSecondary space-y-1 mb-6">
            <li>• 1 personalised plan</li>
            <li>• Email delivery</li>
            <li>• Basic dashboard view</li>
          </ul>
          <button className="mt-auto rounded-full bg-accent text-text text-xs py-2">
            Get started
          </button>
        </div>
        <div className="bg-card border border-primary rounded-2xl p-6 flex flex-col shadow-glow">
          <h2 className="text-lg font-semibold mb-1">Pro</h2>
          <p className="text-xs text-textSecondary mb-4">
            Ideal for consistent lifters who want history and tweaks.
          </p>
          <div className="text-2xl font-heading mb-4">₹499 / month</div>
          <ul className="text-xs text-textSecondary space-y-1 mb-6">
            <li>• Unlimited plan regenerations</li>
            <li>• Plan history and weekly views</li>
            <li>• Priority email support</li>
          </ul>
          <button className="mt-auto rounded-full bg-primary text-black text-xs py-2">
            Upgrade to Pro
          </button>
        </div>
        <div className="bg-card border border-accent/60 rounded-2xl p-6 flex flex-col">
          <h2 className="text-lg font-semibold mb-1">Premium Coaching</h2>
          <p className="text-xs text-textSecondary mb-4">
            For athletes who want 1:1 guidance layered on top of NutriForge.
          </p>
          <div className="text-2xl font-heading mb-4">Custom</div>
          <ul className="text-xs text-textSecondary space-y-1 mb-6">
            <li>• Dedicated nutrition coach</li>
            <li>• Weekly check-ins & adjustments</li>
            <li>• Competition / photoshoot prep options</li>
          </ul>
          <button className="mt-auto rounded-full bg-accent text-text text-xs py-2">
            Talk to us
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pricing;

