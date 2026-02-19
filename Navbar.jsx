import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('nf_token') : null;
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('nf_token');
    localStorage.removeItem('nf_user');
    navigate('/');
  };

  const linkBase =
    'text-sm text-textSecondary hover:text-primary transition-colors px-2 py-1';

  return (
    <header className="sticky top-0 z-40 border-b border-accent/40 bg-background/80 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 group"
        >
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center shadow-glow">
            <span className="font-heading font-bold text-sm text-black">NF</span>
          </div>
          <div className="flex flex-col items-start">
            <span className="font-heading text-sm tracking-wide group-hover:text-primary transition-colors">
              NutriForge
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-textSecondary">
              Indian Gym Diets
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={linkBase}>
            Home
          </NavLink>
          <NavLink to="/features" className={linkBase}>
            Features
          </NavLink>
          <NavLink to="/pricing" className={linkBase}>
            Pricing
          </NavLink>
          <NavLink to="/blog" className={linkBase}>
            Blog
          </NavLink>
          <NavLink to="/about" className={linkBase}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkBase}>
            Contact
          </NavLink>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {token && (
            <NavLink
              to="/dashboard"
              className="text-xs text-textSecondary hover:text-primary"
            >
              Dashboard
            </NavLink>
          )}
          {token ? (
            <button
              onClick={handleLogout}
              className="rounded-full border border-accent px-4 py-1.5 text-xs text-textSecondary hover:text-primary hover:border-primary transition-colors"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/auth"
                className="text-xs text-textSecondary hover:text-primary"
              >
                Login
              </Link>
              <Link
                to="/get-plan"
                className="rounded-full bg-primary text-black text-xs font-semibold px-4 py-1.5 shadow-glow hover:bg-yellow-400 transition-colors"
              >
                Get My Plan
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-full bg-accent border border-accent/60"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-4 bg-text" />
            <span className="block h-0.5 w-4 bg-text" />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-accent/40 bg-background/95 backdrop-blur"
          >
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 text-sm">
              <NavLink to="/" onClick={() => setOpen(false)} className={linkBase}>
                Home
              </NavLink>
              <NavLink
                to="/features"
                onClick={() => setOpen(false)}
                className={linkBase}
              >
                Features
              </NavLink>
              <NavLink
                to="/pricing"
                onClick={() => setOpen(false)}
                className={linkBase}
              >
                Pricing
              </NavLink>
              <NavLink to="/blog" onClick={() => setOpen(false)} className={linkBase}>
                Blog
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setOpen(false)}
                className={linkBase}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => setOpen(false)}
                className={linkBase}
              >
                Contact
              </NavLink>

              <div className="h-px bg-accent/40 my-2" />

              {token ? (
                <>
                  <NavLink
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className={linkBase}
                  >
                    Dashboard
                  </NavLink>
                  <button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="text-xs text-textSecondary hover:text-primary text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/auth"
                    onClick={() => setOpen(false)}
                    className={linkBase}
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/get-plan"
                    onClick={() => setOpen(false)}
                    className="rounded-full bg-primary text-black text-xs font-semibold px-4 py-2 shadow-glow text-center"
                  >
                    Get My Plan
                  </NavLink>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;


