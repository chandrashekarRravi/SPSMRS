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

interface ContentContextType {
  events: Event[];
  photos: GalleryImage[];
  videos: GalleryVideo[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  addPhoto: (photo: Omit<GalleryImage, 'id'>) => void;
  deletePhoto: (id: string) => void;
  addVideo: (video: Omit<GalleryVideo, 'id'>) => void;
  deleteVideo: (id: string) => void;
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

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [photos, setPhotos] = useState<GalleryImage[]>(initialPhotos);
  const [videos, setVideos] = useState<GalleryVideo[]>(initialVideos);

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

  return (
    <ContentContext.Provider
      value={{
        events,
        photos,
        videos,
        addEvent,
        updateEvent,
        deleteEvent,
        addPhoto,
        deletePhoto,
        addVideo,
        deleteVideo,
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
