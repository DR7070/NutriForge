import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-16">
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <motion.h1
            className="text-4xl md:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Indian Diets That{' '}
            <span className="text-accent">Actually Work</span>
          </motion.h1>
          <motion.p
            className="text-muted max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            NutriForge crafts science-backed Indian gym meal plans tailored to
            your goals, schedule, and favorite foods. No fads. No guesswork.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/get-plan"
              className="px-6 py-3 rounded-full bg-accent text-black font-semibold hover:bg-accentSoft transition"
            >
              Get My Plan
            </Link>
            <Link
              to="/auth"
              className="px-6 py-3 rounded-full border border-zinc-700 hover:border-accent text-sm text-muted hover:text-white transition"
            >
              Login to Dashboard
            </Link>
          </motion.div>
          <motion.div
            className="flex gap-6 text-xs text-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div>
              <div className="text-white font-semibold">100% Indian Foods</div>
              <div>Roti, dal, paneer, rice, sabzi & more</div>
            </div>
            <div>
              <div className="text-white font-semibold">Goal-Focused</div>
              <div>Bulk, cut or maintain intelligently</div>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-accent/20 via-accentSoft/10 to-transparent blur-3xl" />
          <div className="relative rounded-3xl bg-surface border border-zinc-800 p-6 space-y-4">
            <h2 className="font-semibold text-lg">Your Day On NutriForge</h2>
            <div className="space-y-3 text-sm text-muted">
              <div className="flex justify-between">
                <span>Breakfast</span>
                <span className="text-white">Paneer oats & chai</span>
              </div>
              <div className="flex justify-between">
                <span>Lunch</span>
                <span className="text-white">Dal, rice, salad, dahi</span>
              </div>
              <div className="flex justify-between">
                <span>Dinner</span>
                <span className="text-white">
                  Roti, sabzi, grilled chicken
                </span>
              </div>
              <div className="flex justify-between">
                <span>Snacks</span>
                <span className="text-white">Fruit, chana, whey</span>
              </div>
            </div>
            <div className="border-t border-zinc-800 pt-4 flex justify-between text-xs">
              <div>
                <div className="text-muted">Calories</div>
                <div className="text-white font-semibold">2,300 kcal</div>
              </div>
              <div>
                <div className="text-muted">Protein</div>
                <div className="text-white font-semibold">140 g</div>
              </div>
              <div>
                <div className="text-muted">Made for</div>
                <div className="text-white font-semibold">Lean Bulk</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: 'Truly Personalized',
            desc: 'Every plan adapts to your gym days, timing, budget, and dietary style.'
          },
          {
            title: 'Desi + Scientific',
            desc: 'Macronutrient targets blended with real Indian meals you actually enjoy.'
          },
          {
            title: 'Actionable Output',
            desc: 'Get a clean dashboard, downloadable PDF, and one-click email of your plan.'
          }
        ].map((item) => (
          <motion.div
            key={item.title}
            className="bg-surface border border-zinc-800 rounded-2xl p-5"
            whileHover={{ y: -4 }}
          >
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-muted">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          {
            name: 'Rohit, 25',
            goal: 'Lean Bulk',
            quote:
              'Finally a bulk plan that feels Indian and not like a bodybuilding forum copy-paste.'
          },
          {
            name: 'Ananya, 29',
            goal: 'Cut',
            quote:
              'The calorie deficit plan kept me full with dal, sabzi and curd. Lost 4 kg in 6 weeks.'
          },
          {
            name: 'Faizan, 32',
            goal: 'Recomp',
            quote:
              'Hit my protein using normal food — rotis, eggs, paneer. The PDF was super handy.'
          }
        ].map((t) => (
          <div
            key={t.name}
            className="bg-surface border border-zinc-800 rounded-2xl p-5 text-sm"
          >
            <div className="text-accent text-xs mb-1">{t.goal}</div>
            <p className="text-muted mb-3">“{t.quote}”</p>
            <div className="text-xs text-zinc-400">{t.name}</div>
          </div>
        ))}
      </section>

      <footer className="border-t border-zinc-800 pt-6 pb-4 text-xs text-muted flex flex-col md:flex-row items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} NutriForge. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            Twitter
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;


