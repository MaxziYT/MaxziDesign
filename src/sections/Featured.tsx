import { usePortfolio } from '@/hooks/usePortfolio';
import { Star, ArrowUpRight } from 'lucide-react';

export function Featured() {
  const { data } = usePortfolio();
  const featuredProjects = data.projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#40E0D0]/10 rounded-full mb-6">
            <Star className="w-4 h-4 text-[#40E0D0]" />
            <span className="text-[#40E0D0] text-sm font-medium">Destacados</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight">
            Marcas
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#40E0D0] tracking-tight">
            Destacadas
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-[#40E0D0]/50 transition-all duration-500">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[#40E0D0] text-sm font-medium mb-1 block">
                        {project.category}
                      </span>
                      <h4 className="text-2xl font-bold text-white">{project.title}</h4>
                    </div>
                    <div className="w-12 h-12 bg-[#40E0D0] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <ArrowUpRight className="w-6 h-6 text-black" />
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 left-4">
                  <div className="w-10 h-10 bg-[#40E0D0]/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <span className="text-[#40E0D0] font-bold">{index + 1}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
