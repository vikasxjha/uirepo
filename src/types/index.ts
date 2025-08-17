export interface UIComponent {
  id: string;
  name: string;
  description: string;
  category: ComponentCategory;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  framework: "html-css" | "react" | "vue" | "svelte";
  hasAnimation: boolean;
  isResponsive: boolean;
  accessibilityScore: number;
  code: {
    html?: string;
    css?: string;
    javascript?: string;
    react?: string;
    vue?: string;
    svelte?: string;
  };
  preview: {
    component: React.ComponentType;
    width?: number;
    height?: number;
    background?: string;
  };
  createdAt: string;
  updatedAt: string;
  author: string;
  likes: number;
  downloads: number;
}

export type ComponentCategory =
  | "all"
  | "buttons"
  | "hero-sections"
  | "footers"
  | "sliders"
  | "search-bars"
  | "navigation"
  | "breadcrumbs"
  | "cards"
  | "progress"
  | "tags"
  | "links"
  | "sidebars"
  | "avatars"
  | "notifications"
  | "forms"
  | "loaders"
  | "tabs"
  | "accordions"
  | "tooltips"
  | "timelines"
  | "galleries"
  | "pricing"
  | "testimonials"
  | "floating-buttons"
  | "dividers"
  | "backgrounds";

export interface CategoryInfo {
  id: ComponentCategory;
  name: string;
  description: string;
  icon: string;
  count: number;
}

export interface FilterOptions {
  search: string;
  category: ComponentCategory;
  framework: string;
  difficulty: string;
  style: string;
  sortBy: "newest" | "popular" | "trending" | "alphabetical";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "user" | "moderator" | "admin";
  createdAt: string;
  favorites: string[];
  submissions: string[];
}
