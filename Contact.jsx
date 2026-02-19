function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-heading font-semibold mb-2">Contact us</h1>
        <p className="text-sm text-textSecondary mb-6">
          Have a question about plans, coaching or partnerships? Drop a note and we&apos;ll
          get back within one business day.
        </p>
        <div className="bg-card border border-accent/60 rounded-2xl p-5 text-sm">
          <h2 className="font-semibold mb-2">FAQ</h2>
          <p className="text-textSecondary mb-2">
            • NutriForge is not medical advice. Always check with your doctor before major
            diet changes.
          </p>
          <p className="text-textSecondary mb-2">
            • Plans are optimised for Indian kitchens – you can customise foods while
            staying within macros.
          </p>
          <p className="text-textSecondary">
            • Premium coaching slots are limited; we prioritise existing Pro members.
          </p>
        </div>
      </div>
      <form className="bg-card border border-accent/60 rounded-2xl p-6 space-y-4 text-sm">
        <div>
          <label className="block text-xs text-textSecondary mb-1">Name</label>
          <input
            type="text"
            className="w-full bg-accent border border-accent/80 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-xs text-textSecondary mb-1">Email</label>
          <input
            type="email"
            className="w-full bg-accent border border-accent/80 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block text-xs text-textSecondary mb-1">Message</label>
          <textarea
            rows={4}
            className="w-full bg-accent border border-accent/80 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary"
            placeholder="Share context so we can help faster."
          />
        </div>
        <button
          type="button"
          className="w-full rounded-full bg-primary text-black text-xs font-semibold py-2"
        >
          Send message
        </button>
      </form>
    </div>
  );
}

export default Contact;

