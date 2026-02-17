import { usePortfolio } from '@/hooks/usePortfolio';
import { Mail, Phone, Instagram, Dribbble, Linkedin, Palette, ArrowRight } from 'lucide-react';

export function Contact() {
  const { data } = usePortfolio();

  return (
    <section id="contact" className="py-24 px-4 md:px-8 lg:px-16 bg-[#1a1a2e]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
              Trabajemos
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-[#40E0D0] mb-8 tracking-tight">
              Juntos
            </h3>
            <p className="text-gray-400 text-lg mb-12 max-w-lg">
              ¿Tienes un proyecto en mente? Contáctame y hagamos realidad tu visión.
            </p>

            <div className="space-y-6">
              <a
                href={`mailto:${data.contactEmail}`}
                className="group flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#40E0D0]/20 rounded-full flex items-center justify-center group-hover:bg-[#40E0D0] transition-colors duration-300">
                  <Mail className="w-5 h-5 text-[#40E0D0] group-hover:text-black transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <span className="text-gray-400 text-sm block">Email</span>
                  <span className="text-white font-medium">{data.contactEmail}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#40E0D0] transform group-hover:translate-x-1 transition-all duration-300" />
              </a>

              <a
                href={`tel:${data.contactPhone.replace(/\s/g, '')}`}
                className="group flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#40E0D0]/20 rounded-full flex items-center justify-center group-hover:bg-[#40E0D0] transition-colors duration-300">
                  <Phone className="w-5 h-5 text-[#40E0D0] group-hover:text-black transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <span className="text-gray-400 text-sm block">Teléfono</span>
                  <span className="text-white font-medium">{data.contactPhone}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-[#40E0D0] transform group-hover:translate-x-1 transition-all duration-300" />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-[#40E0D0]/20 rounded-3xl blur-3xl" />
            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <h4 className="text-xl font-bold text-white mb-6">Redes Sociales</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={data.socialLinks.instagram}
                  className="group flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all duration-300"
                >
                  <Instagram className="w-8 h-8 text-gray-400 group-hover:text-[#40E0D0] transition-colors duration-300" />
                  <span className="text-gray-400 group-hover:text-white text-sm font-medium">Instagram</span>
                </a>

                <a
                  href={data.socialLinks.behance}
                  className="group flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all duration-300"
                >
                  <Palette className="w-8 h-8 text-gray-400 group-hover:text-[#40E0D0] transition-colors duration-300" />
                  <span className="text-gray-400 group-hover:text-white text-sm font-medium">Behance</span>
                </a>

                <a
                  href={data.socialLinks.dribbble}
                  className="group flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all duration-300"
                >
                  <Dribbble className="w-8 h-8 text-gray-400 group-hover:text-[#40E0D0] transition-colors duration-300" />
                  <span className="text-gray-400 group-hover:text-white text-sm font-medium">Dribbble</span>
                </a>

                <a
                  href={data.socialLinks.linkedin}
                  className="group flex flex-col items-center gap-3 p-6 bg-white/5 rounded-xl border border-white/10 hover:border-[#40E0D0]/50 hover:bg-[#40E0D0]/10 transition-all duration-300"
                >
                  <Linkedin className="w-8 h-8 text-gray-400 group-hover:text-[#40E0D0] transition-colors duration-300" />
                  <span className="text-gray-400 group-hover:text-white text-sm font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
