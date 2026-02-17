import { ArrowUp, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 md:px-8 lg:px-16 bg-[#0a0a0f] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src="/logo.png"
              alt="MAXZI DESIGN"
              className="h-12 object-contain"
            />
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              © {currentYear}{' '}
              <span className="text-[#40E0D0] font-medium">MAXZI DESIGN</span>.
              Todos los derechos reservados.
            </p>
            <p className="text-gray-500 text-xs mt-2 flex items-center justify-center md:justify-end gap-1">
              Hecho con <Heart className="w-3 h-3 text-[#40E0D0]" /> en México
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="group w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all duration-300"
          >
            <ArrowUp className="w-5 h-5 text-gray-400 group-hover:text-[#40E0D0] transform group-hover:-translate-y-1 transition-all duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
