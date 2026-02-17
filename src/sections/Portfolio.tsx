import { useState } from 'react';
import { usePortfolio } from '@/hooks/usePortfolio';
import { ExternalLink, Calendar, Tag } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const categories = ['Todos', 'Logo', 'Branding'];

export function Portfolio() {
  const { data } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState<typeof data.projects[0] | null>(null);

  const filteredProjects =
    selectedCategory === 'Todos'
      ? data.projects
      : data.projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 px-4 md:px-8 lg:px-16 bg-[#0a0a0f]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
            Logos
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#40E0D0] tracking-tight">
            Portafolio
          </h3>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
            {data.aboutText}
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#40E0D0] text-black'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-white/5 rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#40E0D0]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#40E0D0]/10"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-[#40E0D0]/20 text-[#40E0D0] text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Calendar className="w-3 h-3" />
                    {project.year}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-white mb-1">{project.title}</h4>
                <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
              </div>

              <div className="absolute top-4 right-4 w-10 h-10 bg-[#40E0D0] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-500">
                <ExternalLink className="w-5 h-5 text-black" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-[#1a1a2e] border-white/10 text-white">
          {selectedProject && (
            <>
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-[#40E0D0]/20 text-[#40E0D0] text-sm font-medium rounded-full flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {selectedProject.category}
                  </span>
                  <span className="flex items-center gap-1 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    {selectedProject.year}
                  </span>
                </div>
                <DialogTitle className="text-3xl font-bold text-white">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-gray-400 text-lg">
                  {selectedProject.description}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
