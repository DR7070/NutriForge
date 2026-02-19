function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-6">
      <h1 className="text-3xl font-heading font-semibold">About NutriForge</h1>
      <p className="text-sm text-textSecondary max-w-3xl">
        NutriForge is a focused nutrition companion for Indian gym-goers. We blend
        modern sports nutrition principles with the realities of Indian kitchens,
        tiffins and budgets so you can follow a plan that actually fits your life.
      </p>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-card/80 border border-accent/60 rounded-2xl p-4 text-sm">
          <h2 className="text-base font-semibold mb-2">Why Indian diets</h2>
          <p className="text-textSecondary">
            Most generic plans ignore dal, roti, rice and sabzi. We lean into them and
            optimise macros around foods you already love.
          </p>
        </div>
        <div className="bg-card/80 border border-accent/60 rounded-2xl p-4 text-sm">
          <h2 className="text-base font-semibold mb-2">Mission</h2>
          <p className="text-textSecondary">
            Make sustainable, gym-friendly Indian eating simple for beginners, busy
            professionals and serious lifters alike.
          </p>
        </div>
        <div className="bg-card/80 border border-accent/60 rounded-2xl p-4 text-sm">
          <h2 className="text-base font-semibold mb-2">Vision</h2>
          <p className="text-textSecondary">
            Become the go-to platform for personalised Indian nutrition, globally.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;

