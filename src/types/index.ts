export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface PortfolioData {
  projects: Project[];
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    instagram?: string;
    behance?: string;
    dribbble?: string;
    linkedin?: string;
  };
}
