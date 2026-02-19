function Blog() {
  const posts = [
    {
      title: 'Building muscle on dal, roti and rice',
      summary: 'How to structure macros around classic Indian staples without dry boiled food.',
      tag: 'Muscle gain'
    },
    {
      title: 'Cutting without hating your plate',
      summary: 'Practical deficit strategies with sabzi, curd, chaas and sensible snacking.',
      tag: 'Fat loss'
    },
    {
      title: 'Weekend weddings, weekdays in the gym',
      summary: 'Balancing social life with physique goals in an Indian context.',
      tag: 'Lifestyle'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-heading font-semibold mb-2">NutriForge Journal</h1>
      <p className="text-sm text-textSecondary mb-8 max-w-2xl">
        Long-form guides, bite-sized tips and playbooks on training, Indian food and
        recovery. Content layer only – you can plug your own CMS later.
      </p>
      <div className="grid gap-5">
        {posts.map((post) => (
          <article
            key={post.title}
            className="bg-card border border-accent/60 rounded-2xl p-5 text-sm"
          >
            <div className="text-[11px] uppercase tracking-[0.18em] text-textSecondary mb-2">
              {post.tag}
            </div>
            <h2 className="text-base font-semibold mb-1">{post.title}</h2>
            <p className="text-textSecondary">{post.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Blog;

