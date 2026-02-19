import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;


