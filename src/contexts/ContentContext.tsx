import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface EventImage {
  id: string;
  url: string;
}

export interface EventVideo {
  id: string;
  url: string;
  title: string;
}

export interface Event {
  id: string;
  date: string;
  title: { en: string; kn: string };
  description?: { en: string; kn: string };
  images?: EventImage[];
  videos?: EventVideo[];
}

export interface GalleryImage {
  id: string;
  url: string;
  category: string;
}

export interface GalleryVideo {
  id: string;
  thumbnail: string;
  title: string;
  duration: string;
  videoUrl?: string;
}

export interface Testimonial {
  id: string;
  name: { en: string; kn: string };
  role: { en: string; kn: string };
  image: string;
  quote: { en: string; kn: string };
  rating: number;
}

export interface NewsItem {
  id: string;
  title: { en: string; kn: string };
  excerpt: { en: string; kn: string };
  image: string;
  date: string;
  category: string;
}

interface ContentContextType {
  events: Event[];
  photos: GalleryImage[];
  videos: GalleryVideo[];
  testimonials: Testimonial[];
  news: NewsItem[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  addPhoto: (photo: Omit<GalleryImage, 'id'>) => void;
  deletePhoto: (id: string) => void;
  addVideo: (video: Omit<GalleryVideo, 'id'>) => void;
  deleteVideo: (id: string) => void;
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: string, updates: Partial<Testimonial>) => void;
  deleteTestimonial: (id: string) => void;
  addNews: (news: Omit<NewsItem, 'id'>) => void;
  updateNews: (id: string, updates: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

const initialEvents: Event[] = [
  { id: '1', date: 'Dec 15', title: { en: 'Annual Day Celebration', kn: 'ವಾರ್ಷಿಕ ದಿನ ಆಚರಣೆ' }, description: { en: 'Join us for our grand annual day celebration featuring cultural performances and awards ceremony.', kn: 'ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಪ್ರಶಸ್ತಿ ಸಮಾರಂಭವನ್ನು ಒಳಗೊಂಡ ನಮ್ಮ ಭವ್ಯ ವಾರ್ಷಿಕ ದಿನದ ಆಚರಣೆಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ.' } },
  { id: '2', date: 'Dec 20', title: { en: 'Christmas Carnival', kn: 'ಕ್ರಿಸ್ಮಸ್ ಕಾರ್ನಿವಲ್' }, description: { en: 'A festive carnival with games, food stalls, and holiday activities for all students and families.', kn: 'ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಆಟಗಳು, ಆಹಾರ ಸ್ಟಾಲ್‌ಗಳು ಮತ್ತು ರಜಾ ಚಟುವಟಿಕೆಗಳೊಂದಿಗೆ ಹಬ್ಬದ ಕಾರ್ನಿವಲ್.' } },
  { id: '3', date: 'Jan 5', title: { en: 'Science Exhibition', kn: 'ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ' }, description: { en: 'Students showcase their innovative science projects and experiments.', kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ತಮ್ಮ ನವೀನ ವಿಜ್ಞಾನ ಯೋಜನೆಗಳು ಮತ್ತು ಪ್ರಯೋಗಗಳನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಾರೆ.' } },
  { id: '4', date: 'Jan 15', title: { en: 'Sports Meet', kn: 'ಕ್ರೀಡಾಕೂಟ' }, description: { en: 'Annual sports competition featuring athletics, team sports, and more.', kn: 'ಅಥ್ಲೆಟಿಕ್ಸ್, ತಂಡದ ಕ್ರೀಡೆಗಳು ಮತ್ತು ಹೆಚ್ಚಿನವುಗಳನ್ನು ಒಳಗೊಂಡ ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ಸ್ಪರ್ಧೆ.' } },
  { id: '5', date: 'Jan 26', title: { en: 'Republic Day Program', kn: 'ಗಣರಾಜ್ಯೋತ್ಸವ ಕಾರ್ಯಕ್ರಮ' }, description: { en: 'Patriotic celebrations with flag hoisting, cultural programs, and speeches.', kn: 'ಧ್ವಜಾರೋಹಣ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಭಾಷಣಗಳೊಂದಿಗೆ ದೇಶಭಕ್ತಿಯ ಆಚರಣೆಗಳು.' } },
  { id: '6', date: 'Feb 10', title: { en: 'Parent-Teacher Meeting', kn: 'ಪೋಷಕ-ಶಿಕ್ಷಕ ಸಭೆ' }, description: { en: 'Discuss student progress and development with teachers.', kn: 'ಶಿಕ್ಷಕರೊಂದಿಗೆ ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರಗತಿ ಮತ್ತು ಅಭಿವೃದ್ಧಿಯನ್ನು ಚರ್ಚಿಸಿ.' } },
];

const initialPhotos: GalleryImage[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80', category: 'Classroom' },
  { id: '2', url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80', category: 'Campus' },
  { id: '3', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', category: 'Activities' },
  { id: '4', url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80', category: 'Students' },
  { id: '5', url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80', category: 'Events' },
  { id: '6', url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80', category: 'Classroom' },
  { id: '7', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80', category: 'Library' },
  { id: '8', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80', category: 'Study' },
  { id: '9', url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80', category: 'Campus' },
  { id: '10', url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80', category: 'Activities' },
  { id: '11', url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80', category: 'Sports' },
  { id: '12', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80', category: 'Events' },
];

const initialVideos: GalleryVideo[] = [
  { id: '1', thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80', title: 'Annual Day 2023', duration: '15:30' },
  { id: '2', thumbnail: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80', title: 'Sports Day Highlights', duration: '8:45' },
  { id: '3', thumbnail: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80', title: 'Science Fair 2023', duration: '12:20' },
  { id: '4', thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', title: 'Library Tour', duration: '5:15' },
];

const initialTestimonials: Testimonial[] = [
  {
    id: '1',
    name: { en: 'Priya Sharma', kn: 'ಪ್ರಿಯಾ ಶರ್ಮಾ' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'Chaitanya Gurukula transformed my child\'s learning experience. The teachers are incredibly dedicated and the holistic approach to education is truly remarkable.', kn: 'ಚೈತನ್ಯ ಗುರುಕುಲವು ನನ್ನ ಮಗುವಿನ ಕಲಿಕೆಯ ಅನುಭವವನ್ನು ಬದಲಾಯಿಸಿದೆ. ಶಿಕ್ಷಕರು ಅತ್ಯಂತ ಸಮರ್ಪಿತರಾಗಿದ್ದಾರೆ.' },
    rating: 5,
  },
  {
    id: '2',
    name: { en: 'Rajesh Kumar', kn: 'ರಾಜೇಶ್ ಕುಮಾರ್' },
    role: { en: 'Alumni (Batch 2018)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2018 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'The values and education I received here laid the foundation for my success. I\'m now pursuing my dream career in engineering.', kn: 'ನಾನು ಇಲ್ಲಿ ಪಡೆದ ಮೌಲ್ಯಗಳು ಮತ್ತು ಶಿಕ್ಷಣವು ನನ್ನ ಯಶಸ್ಸಿಗೆ ಅಡಿಪಾಯ ಹಾಕಿತು.' },
    rating: 5,
  },
  {
    id: '3',
    name: { en: 'Lakshmi Devi', kn: 'ಲಕ್ಷ್ಮಿ ದೇವಿ' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'What sets this school apart is the perfect balance between academics and extracurricular activities. My daughter has flourished in every way.', kn: 'ಈ ಶಾಲೆಯನ್ನು ವಿಶೇಷವಾಗಿಸುವುದು ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳ ನಡುವಿನ ಪರಿಪೂರ್ಣ ಸಮತೋಲನ.' },
    rating: 5,
  },
  {
    id: '4',
    name: { en: 'Arun Hegde', kn: 'ಅರುಣ್ ಹೆಗ್ಡೆ' },
    role: { en: 'Alumni (Batch 2015)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2015 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'The discipline, respect, and knowledge I gained at Chaitanya Gurukula continue to guide me. It\'s more than a school—it\'s a family.', kn: 'ಚೈತನ್ಯ ಗುರುಕುಲದಲ್ಲಿ ನಾನು ಪಡೆದ ಶಿಸ್ತು, ಗೌರವ ಮತ್ತು ಜ್ಞಾನವು ನನಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಿದೆ.' },
    rating: 5,
  },
  {
    id: '5',
    name: { en: 'Meena Rao', kn: 'ಮೀನಾ ರಾವ್' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'The individual attention each student receives here is remarkable. Teachers truly care about every child\'s progress and well-being.', kn: 'ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಗೆ ಇಲ್ಲಿ ಸಿಗುವ ವೈಯಕ್ತಿಕ ಗಮನ ಗಮನಾರ್ಹವಾಗಿದೆ.' },
    rating: 5,
  },
  {
    id: '6',
    name: { en: 'Suresh Patil', kn: 'ಸುರೇಶ್ ಪಾಟೀಲ್' },
    role: { en: 'Alumni (Batch 2020)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2020 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'From science labs to sports fields, every facility here is world-class. I credit my success in competitive exams to this institution.', kn: 'ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯಗಳಿಂದ ಕ್ರೀಡಾ ಮೈದಾನಗಳವರೆಗೆ, ಇಲ್ಲಿನ ಪ್ರತಿ ಸೌಲಭ್ಯವು ವಿಶ್ವ ದರ್ಜೆಯದ್ದಾಗಿದೆ.' },
    rating: 5,
  },
  {
    id: '7',
    name: { en: 'Kavitha Nair', kn: 'ಕವಿತಾ ನಾಯರ್' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'The cultural programs and value education here help shape well-rounded individuals. My son has become more confident and compassionate.', kn: 'ಇಲ್ಲಿನ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಮೌಲ್ಯ ಶಿಕ್ಷಣವು ಸರ್ವಾಂಗೀಣ ವ್ಯಕ್ತಿಗಳನ್ನು ರೂಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.' },
    rating: 5,
  },
  {
    id: '8',
    name: { en: 'Ganesh Murthy', kn: 'ಗಣೇಶ್ ಮೂರ್ತಿ' },
    role: { en: 'Alumni (Batch 2012)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2012 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    quote: { en: 'The memories and friendships I made here are priceless. The school\'s emphasis on teamwork prepared me for corporate life.', kn: 'ನಾನು ಇಲ್ಲಿ ಮಾಡಿದ ನೆನಪುಗಳು ಮತ್ತು ಸ್ನೇಹಗಳು ಅಮೂಲ್ಯವಾಗಿವೆ.' },
    rating: 5,
  },
];

const initialNews: NewsItem[] = [
  {
    id: '1',
    title: { en: 'Students Excel in State Science Olympiad', kn: 'ರಾಜ್ಯ ವಿಜ್ಞಾನ ಒಲಿಂಪಿಯಾಡ್‌ನಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿಗಳ ಉತ್ಕೃಷ್ಟತೆ' },
    excerpt: { en: 'Our students secured top positions in the Karnataka State Science Olympiad, bringing home 5 gold medals.', kn: 'ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿಜ್ಞಾನ ಒಲಿಂಪಿಯಾಡ್‌ನಲ್ಲಿ ಅಗ್ರ ಸ್ಥಾನಗಳನ್ನು ಪಡೆದರು.' },
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
    date: 'Dec 10, 2024',
    category: 'Achievement',
  },
  {
    id: '2',
    title: { en: 'New Computer Lab Inaugurated', kn: 'ಹೊಸ ಕಂಪ್ಯೂಟರ್ ಲ್ಯಾಬ್ ಉದ್ಘಾಟನೆ' },
    excerpt: { en: 'State-of-the-art computer laboratory with 50 workstations was inaugurated by the Education Minister.', kn: '50 ವರ್ಕ್‌ಸ್ಟೇಷನ್‌ಗಳನ್ನು ಹೊಂದಿರುವ ಅತ್ಯಾಧುನಿಕ ಕಂಪ್ಯೂಟರ್ ಪ್ರಯೋಗಾಲಯವನ್ನು ಶಿಕ್ಷಣ ಸಚಿವರು ಉದ್ಘಾಟಿಸಿದರು.' },
    image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80',
    date: 'Dec 5, 2024',
    category: 'Infrastructure',
  },
  {
    id: '3',
    title: { en: 'Annual Sports Day Announced', kn: 'ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ದಿನ ಘೋಷಣೆ' },
    excerpt: { en: 'Mark your calendars! The Annual Sports Day will be held on January 15th with exciting competitions.', kn: 'ನಿಮ್ಮ ಕ್ಯಾಲೆಂಡರ್‌ಗಳಲ್ಲಿ ಗುರುತಿಸಿ! ವಾರ್ಷಿಕ ಕ್ರೀಡಾ ದಿನವನ್ನು ಜನವರಿ 15 ರಂದು ನಡೆಸಲಾಗುವುದು.' },
    image: 'https://images.unsplash.com/photo-1461896836934- voices-52aa2843e9?w=600&q=80',
    date: 'Dec 1, 2024',
    category: 'Events',
  },
  {
    id: '4',
    title: { en: 'Cultural Exchange Program with Japan', kn: 'ಜಪಾನ್‌ನೊಂದಿಗೆ ಸಾಂಸ್ಕೃತಿಕ ವಿನಿಮಯ ಕಾರ್ಯಕ್ರಮ' },
    excerpt: { en: 'Students participated in a virtual cultural exchange program with a partner school in Tokyo.', kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಟೋಕಿಯೊದ ಪಾಲುದಾರ ಶಾಲೆಯೊಂದಿಗೆ ವರ್ಚುವಲ್ ಸಾಂಸ್ಕೃತಿಕ ವಿನಿಮಯ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಭಾಗವಹಿಸಿದರು.' },
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80',
    date: 'Nov 28, 2024',
    category: 'Programs',
  },
];

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [photos, setPhotos] = useState<GalleryImage[]>(initialPhotos);
  const [videos, setVideos] = useState<GalleryVideo[]>(initialVideos);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [news, setNews] = useState<NewsItem[]>(initialNews);

  const addEvent = (event: Omit<Event, 'id'>) => {
    setEvents(prev => [...prev, { ...event, id: `event_${Date.now()}` }]);
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const addPhoto = (photo: Omit<GalleryImage, 'id'>) => {
    setPhotos(prev => [...prev, { ...photo, id: `photo_${Date.now()}` }]);
  };

  const deletePhoto = (id: string) => {
    setPhotos(prev => prev.filter(p => p.id !== id));
  };

  const addVideo = (video: Omit<GalleryVideo, 'id'>) => {
    setVideos(prev => [...prev, { ...video, id: `video_${Date.now()}` }]);
  };

  const deleteVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
  };

  const addTestimonial = (testimonial: Omit<Testimonial, 'id'>) => {
    setTestimonials(prev => [...prev, { ...testimonial, id: `testimonial_${Date.now()}` }]);
  };

  const updateTestimonial = (id: string, updates: Partial<Testimonial>) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  const addNews = (newsItem: Omit<NewsItem, 'id'>) => {
    setNews(prev => [...prev, { ...newsItem, id: `news_${Date.now()}` }]);
  };

  const updateNews = (id: string, updates: Partial<NewsItem>) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, ...updates } : n));
  };

  const deleteNews = (id: string) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  return (
    <ContentContext.Provider
      value={{
        events,
        photos,
        videos,
        testimonials,
        news,
        addEvent,
        updateEvent,
        deleteEvent,
        addPhoto,
        deletePhoto,
        addVideo,
        deleteVideo,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        addNews,
        updateNews,
        deleteNews,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = (): ContentContextType => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
