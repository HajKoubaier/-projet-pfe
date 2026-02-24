
export interface Service {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  icon: string;
}

export interface NewsItem {
  id: string;
  title: Record<Language, string>;
  date: string;
  summary: Record<Language, string>;
  imageUrl: string;
  videoUrl?: string;
  content?: Record<Language, string>;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: Record<Language, string>;
  description?: Record<Language, string>;
  date: string;
}

export interface Article {
  id: string;
  title: Record<Language, string>;
  author: string;
  date: string;
  category: string;
  content: Record<Language, string>;
  imageUrl: string;
  videoUrl?: string;
  status: 'draft' | 'published';
}


export interface HeroSlide {
  id: string;
  badge: { fr: string, ar: string, en: string };
  title: { fr: string, ar: string, en: string };
  subtitle: { fr: string, ar: string, en: string };
  description: { fr: string, ar: string, en: string };
  imageUrl: string;
  ctaLink?: string;
  ctaText?: { fr: string, ar: string, en: string };
}

export interface SiteData {
  hero: HeroSlide[];
  services: Service[];
  news: NewsItem[];
  media: MediaItem[];
  articles: Article[];
  visibility: Record<string, boolean>;
  mainMenu?: MenuItem[];
}

export interface MenuItem {
  id: string;
  label: Record<Language, string>;
  view?: AppView;
  subItems?: MenuItem[];
  sections?: PageSection[];
}

export interface PageSection {
  id: string;
  type: 'title' | 'list_item' | 'text';
  title: Record<Language, string>;
  content?: Record<Language, string>;
  subSections?: PageSection[];
}



export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'citizen' | 'enterprise' | 'admin';
  status?: 'pending' | 'approved' | 'rejected';
  avatar?: string;
  joinedDate: string;
}

export interface Notification {
  id: string;
  userId: string; // 'all' for broadcast
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface UserMessage {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  date: string;
  status: 'new' | 'read' | 'replied';
}

export type Language = 'fr' | 'ar' | 'en';

export type AppView =
  | 'home' | 'login' | 'dashboard' | 'about' | 'services' | 'documents'
  | 'tenders' | 'contact' | 'news-detail'
  | 'presentation' | 'missions' | 'history' | 'resources' | 'references' | 'international'
  | 'consulting' | 'project-management' | 'development' | 'hosting' | 'interoperability'
  | 'business-continuity' | 'deployment' | 'training' | 'domain-name';
