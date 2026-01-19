
import { Teacher, Prayer } from './types';

export const TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'Venerable Master Wei',
    title: 'Zen Master',
    image: 'https://picsum.photos/seed/monk/400/400',
    description: 'Specializes in mindful presence and compassionate living.'
  },
  {
    id: 't2',
    name: 'Sister Mary Grace',
    title: 'Contemplative Guide',
    image: 'https://picsum.photos/seed/sister/400/400',
    description: 'Dedicated to silent prayer and community service.'
  },
  {
    id: 't3',
    name: 'Guru Dev Shanti',
    title: 'Vedic Scholar',
    image: 'https://picsum.photos/seed/guru/400/400',
    description: 'Guidance on inner peace and universal consciousness.'
  }
];

export const INITIAL_PRAYERS: Prayer[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Sarah Jenkins',
    userAvatar: 'https://i.pravatar.cc/150?u=sarah',
    type: 'text',
    content: 'Praying for world peace and the health of my elderly parents. May they find comfort in every breath.',
    timestamp: Date.now() - 3600000,
    likes: 24,
    sharedCount: 5,
    intercessions: 12,
    tags: ['Peace', 'Family']
  },
  {
    id: 'p2',
    userId: 'u2',
    userName: 'Michael Chen',
    userAvatar: 'https://i.pravatar.cc/150?u=mike',
    type: 'audio',
    mediaUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    timestamp: Date.now() - 7200000,
    likes: 45,
    sharedCount: 2,
    intercessions: 8,
    tags: ['Gratitude']
  }
];
