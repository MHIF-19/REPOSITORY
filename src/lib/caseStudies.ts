export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  type: string;
  status: string;
  stack: string[];
  accent: string;
  image: string;
  links: { label: string; href: string }[];
  overview: string[];
  stats: { value: string; label: string }[];
  problem: { heading: string; paragraphs: string[] };
  built: {
    heading: string;
    intro: string;
    categories: { name: string; count: string; examples: string }[];
  };
  features: { heading: string; items: { title: string; desc: string }[] };
  challenges: {
    heading: string;
    items: { title: string; desc: string }[];
  };
  outcome: { heading: string; paragraphs: string[] };
  next: { heading: string; items: string[] };
  gallery?: {
    src: string;
    caption: string;
    youtubeId?: string;
  }[];
};

export const caseStudies: Record<string, CaseStudy> = {};
