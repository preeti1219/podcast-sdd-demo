export interface Episode {
  id: string;
  title: string;
  description: string;
  publishDate: string;
  duration: string;
  coverImage: string;
  host: string;
  featured: boolean;
  recommended: boolean;
  details: string;
  tags: string[];
}
