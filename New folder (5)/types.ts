
export type PrayerType = 'text' | 'audio' | 'video';

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface Prayer {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  type: PrayerType;
  content?: string; // For text
  mediaUrl?: string; // For audio/video
  timestamp: number;
  likes: number;
  sharedCount: number;
  intercessions: number;
  tags: string[];
}

export interface Teacher {
  id: string;
  name: string;
  title: string;
  image: string;
  description: string;
}
