import { AuthProvider } from '@/hooks/useAuth';
import { PortfolioProvider } from '@/hooks/usePortfolio';
import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { Portfolio } from '@/sections/Portfolio';
import { Featured } from '@/sections/Featured';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { AdminPanel } from '@/sections/AdminPanel';
import { LoginModal } from '@/sections/LoginModal';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <PortfolioProvider>
        <div className="min-h-screen bg-[#0a0a0f]">
          <Navigation />
          <main>
            <Hero />
            <Portfolio />
            <Featured />
            <Contact />
          </main>
          <Footer />
          <LoginModal />
          <AdminPanel />
        </div>
      </PortfolioProvider>
    </AuthProvider>
  );
}

export default App;
