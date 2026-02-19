function Footer() {
  return (
    <footer className="border-t border-accent/40 bg-background/80 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-textSecondary">
        <span>© {new Date().getFullYear()} NutriForge Labs. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#features" className="hover:text-primary">
            Features
          </a>
          <a href="#pricing" className="hover:text-primary">
            Pricing
          </a>
          <a href="#blog" className="hover:text-primary">
            Blog
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


