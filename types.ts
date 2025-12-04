export interface GeneratedSection {
  title: string;
  description: string;
  layoutType: 'hero' | 'grid' | 'split' | 'centered';
  suggestedColors: string[];
}

export interface WebsitePlan {
  name: string;
  tagline: string;
  sections: GeneratedSection[];
}
