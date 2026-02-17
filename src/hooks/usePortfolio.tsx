import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { Project, PortfolioData } from '@/types';

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'LiuSport',
    category: 'Logo',
    year: '2026',
    description: 'Diseño de identidad visual para marca deportiva',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Picsart_23-07-29_20-22-35-598.jpg',
    featured: true,
  },
  {
    id: '2',
    title: 'Melaos',
    category: 'Logo',
    year: '2026',
    description: 'Diseño de identidad visual para marca de dulces',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/lOGO%20PRIN_20240111_010244_0000.png',
    featured: true,
  },
  {
    id: '3',
    title: 'Divinisimas',
    category: 'Logo',
    year: '2026',
    description: 'Diseño de identidad visual para marca de cremas',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/6077e8a2-66a9-48ae-84e8-4d73f766f9f0-Photoroom.png',
    featured: true,
  },
  {
    id: '4',
    title: 'Ilustracion Digital Retrato',
    category: 'Branding',
    year: '2026',
    description: 'Ilustración realizada en Krita con tableta Grafica a partir de foto real',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Foto%20Mi%20Princesa.png',
    featured: true,
  },
  {
    id: '5',
    title: 'LiuSport Producto',
    category: 'Branding',
    year: '2026',
    description: 'Diseño de producto para LiuSport',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Sueter%202%20Mi%20Prin.png',
    featured: true,
  },
  {
    id: '6',
    title: 'Divinisimas Producto',
    category: 'Branding',
    year: '2026',
    description: 'Diseño de producto para Divinisimas',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Divinisimas%20mockup.png',
    featured: true,
  }
  ,{
    id: '7',
    title: 'Melaos producto 1',
    category: 'Branding',
    year: '2026',
    description: 'Diseño de producto para Melaos 1',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Melaos%20mockup-Photoroom.png',
    featured: true,
  },
  {
    id: '8',
    title: 'Melaos Producto 2',
    category: 'Branding',
    year: '2026',
    description: 'Diseño de producto para Melaos 2',
    image: 'https://69944294bb8c9cf4b8b3761b.imgix.net/Picsart_24-01-14_13-37-42-640.jpg',
    featured: true,
  },
];

const defaultData: PortfolioData = {
  projects: defaultProjects,
  heroTitle: 'DISEÑADOR',
  heroSubtitle: 'GRÁFICO',
  aboutText: 'Colección de diseños de logos e identidad visual creados para diversas marcas y proyectos.',
  contactEmail: 'maxzidesign@gmail.com',
  contactPhone: '+58 414 1462389',
  socialLinks: {
    instagram: 'https://www.instagram.com/maxzidesign/',
    behance: 'https://www.behance.net/maxzidesign',
    dribbble: '#',
    linkedin: '#',
  },
};

interface PortfolioContextType {
  data: PortfolioData;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  updateSettings: (settings: Partial<PortfolioData>) => void;
  uploadImage: (file: File) => Promise<string>;
}

const PortfolioContext = createContext<PortfolioContextType | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('maxzi_portfolio');
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem('maxzi_portfolio', JSON.stringify(data));
  }, [data]);

  const addProject = useCallback((project: Omit<Project, 'id'>) => {
    const newProject: Project = {
      ...project,
      id: Date.now().toString(),
    };
    setData((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
  }, []);

  const updateProject = useCallback((id: string, project: Partial<Project>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === id ? { ...p, ...project } : p
      ),
    }));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  }, []);

  const updateSettings = useCallback((settings: Partial<PortfolioData>) => {
    setData((prev) => ({ ...prev, ...settings }));
  }, []);

  const uploadImage = useCallback(async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        resolve(result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        addProject,
        updateProject,
        deleteProject,
        updateSettings,
        uploadImage,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
