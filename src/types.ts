export type ContentType = 'movie' | 'series' | 'anime' | 'cartoon';

export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  type: ContentType;
  genre: string[];
  year: number;
  rating: number;
  country: string;
  language: string;
  duration: string;
  cast?: string[];
  director?: string;
  createdAt: any;
  isTrending?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  photoURL: string;
  watchlist: string[];
  history: { id: string; timestamp: any }[];
  isAdmin: boolean;
}

export interface Channel {
  id: string;
  name: string;
  logo: string;
  streamUrl: string;
  category: string;
}
