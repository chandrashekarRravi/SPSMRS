import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'kn';

interface Translations {
  [key: string]: {
    en: string;
    kn: string;
  };
}

const translations: Translations = {
  // Navigation
  home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
  about: { en: 'About', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
  education: { en: 'Education', kn: 'ಶಿಕ್ಷಣ' },
  gallery: { en: 'Gallery', kn: 'ಗ್ಯಾಲರಿ' },
  contact: { en: 'Contact', kn: 'ಸಂಪರ್ಕ' },
  login: { en: 'Login', kn: 'ಲಾಗಿನ್' },
  signup: { en: 'Sign Up', kn: 'ಸೈನ್ ಅಪ್' },
  logout: { en: 'Logout', kn: 'ಲಾಗೌಟ್' },
  dashboard: { en: 'Dashboard', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
  
  // Hero Section
  heroTitle: { en: 'Welcome to Chaitanya Gurukula', kn: 'ಚೈತನ್ಯ ಗುರುಕುಲಕ್ಕೆ ಸ್ವಾಗತ' },
  heroSubtitle: { en: 'Nurturing Minds, Building Futures', kn: 'ಮನಸ್ಸುಗಳನ್ನು ಪೋಷಿಸುವುದು, ಭವಿಷ್ಯವನ್ನು ನಿರ್ಮಿಸುವುದು' },
  heroDescription: { en: 'A premier institution dedicated to holistic education, blending traditional values with modern learning methodologies.', kn: 'ಸಮಗ್ರ ಶಿಕ್ಷಣಕ್ಕೆ ಮೀಸಲಾದ ಪ್ರಮುಖ ಸಂಸ್ಥೆ, ಸಾಂಪ್ರದಾಯಿಕ ಮೌಲ್ಯಗಳನ್ನು ಆಧುನಿಕ ಕಲಿಕಾ ವಿಧಾನಗಳೊಂದಿಗೆ ಸಂಯೋಜಿಸುತ್ತದೆ.' },
  exploreMore: { en: 'Explore More', kn: 'ಇನ್ನಷ್ಟು ಅನ್ವೇಷಿಸಿ' },
  applyNow: { en: 'Apply Now', kn: 'ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' },
  applyNowTitle: { en: 'Join Our School Family!', kn: 'ನಮ್ಮ ಶಾಲೆಯ ಕುಟುಂಬಕ್ಕೆ ಸೇರಿ!' },
  applyNowDescription: { en: 'Admissions are now open for the upcoming academic year. Give your child the gift of quality education.', kn: 'ಮುಂಬರುವ ಶೈಕ್ಷಣಿಕ ವರ್ಷಕ್ಕೆ ಪ್ರವೇಶಗಳು ಈಗ ತೆರೆದಿವೆ. ನಿಮ್ಮ ಮಗುವಿಗೆ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣದ ಉಡುಗೊರೆ ನೀಡಿ.' },
  maybeLater: { en: 'Maybe Later', kn: 'ನಂತರ' },
  limitedSeats: { en: 'Limited seats available. Apply early!', kn: 'ಸೀಮಿತ ಸೀಟುಗಳು ಲಭ್ಯವಿದೆ. ಬೇಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ!' },
  
  // Events
  upcomingEvents: { en: 'Upcoming Events', kn: 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು' },
  
  // Sections
  photoGallery: { en: 'Photo Gallery', kn: 'ಫೋಟೋ ಗ್ಯಾಲರಿ' },
  videoGallery: { en: 'Video Gallery', kn: 'ವೀಡಿಯೋ ಗ್ಯಾಲರಿ' },
  viewAll: { en: 'View All', kn: 'ಎಲ್ಲಾ ವೀಕ್ಷಿಸಿ' },
  
  // About Page
  aboutTitle: { en: 'About Chaitanya Gurukula', kn: 'ಚೈತನ್ಯ ಗುರುಕುಲದ ಬಗ್ಗೆ' },
  ourMission: { en: 'Our Mission', kn: 'ನಮ್ಮ ಧ್ಯೇಯ' },
  ourVision: { en: 'Our Vision', kn: 'ನಮ್ಮ ದೃಷ್ಟಿ' },
  ourValues: { en: 'Our Values', kn: 'ನಮ್ಮ ಮೌಲ್ಯಗಳು' },
  missionText: { en: 'To provide quality education that nurtures intellectual curiosity, builds character, and prepares students for lifelong success.', kn: 'ಬೌದ್ಧಿಕ ಕುತೂಹಲವನ್ನು ಪೋಷಿಸುವ, ಚಾರಿತ್ರ್ಯವನ್ನು ನಿರ್ಮಿಸುವ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಜೀವಿತಾವಧಿಯ ಯಶಸ್ಸಿಗೆ ಸಿದ್ಧಪಡಿಸುವ ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣವನ್ನು ಒದಗಿಸುವುದು.' },
  visionText: { en: 'To be a leading educational institution that inspires innovation, fosters global citizenship, and creates future leaders.', kn: 'ನಾವೀನ್ಯತೆಯನ್ನು ಪ್ರೇರೇಪಿಸುವ, ಜಾಗತಿಕ ನಾಗರಿಕತ್ವವನ್ನು ಬೆಳೆಸುವ ಮತ್ತು ಭವಿಷ್ಯದ ನಾಯಕರನ್ನು ಸೃಷ್ಟಿಸುವ ಪ್ರಮುಖ ಶೈಕ್ಷಣಿಕ ಸಂಸ್ಥೆಯಾಗುವುದು.' },
  
  // Education Page
  preSchool: { en: 'Pre-School', kn: 'ಪ್ರಿ-ಸ್ಕೂಲ್' },
  primarySchool: { en: 'Primary School', kn: 'ಪ್ರಾಥಮಿಕ ಶಾಲೆ' },
  highSchool: { en: 'High School', kn: 'ಪ್ರೌಢಶಾಲೆ' },
  preSchoolDesc: { en: 'Our pre-school program focuses on early childhood development through play-based learning, creative activities, and social interaction.', kn: 'ನಮ್ಮ ಪ್ರಿ-ಸ್ಕೂಲ್ ಕಾರ್ಯಕ್ರಮವು ಆಟ-ಆಧಾರಿತ ಕಲಿಕೆ, ಸೃಜನಾತ್ಮಕ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಸಾಮಾಜಿಕ ಸಂವಹನದ ಮೂಲಕ ಆರಂಭಿಕ ಬಾಲ್ಯ ಅಭಿವೃದ್ಧಿಯ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸುತ್ತದೆ.' },
  primarySchoolDesc: { en: 'Our primary school curriculum builds strong foundations in literacy, numeracy, and critical thinking while encouraging curiosity and creativity.', kn: 'ನಮ್ಮ ಪ್ರಾಥಮಿಕ ಶಾಲಾ ಪಠ್ಯಕ್ರಮವು ಕುತೂಹಲ ಮತ್ತು ಸೃಜನಶೀಲತೆಯನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುವಾಗ ಸಾಕ್ಷರತೆ, ಸಂಖ್ಯಾಶಾಸ್ತ್ರ ಮತ್ತು ವಿಮರ್ಶಾತ್ಮಕ ಚಿಂತನೆಯಲ್ಲಿ ಬಲವಾದ ಅಡಿಪಾಯವನ್ನು ನಿರ್ಮಿಸುತ್ತದೆ.' },
  highSchoolDesc: { en: 'Our high school program prepares students for higher education and future careers with advanced academics, extracurricular activities, and career guidance.', kn: 'ನಮ್ಮ ಪ್ರೌಢಶಾಲಾ ಕಾರ್ಯಕ್ರಮವು ಉನ್ನತ ಶಿಕ್ಷಣ, ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ವೃತ್ತಿಜೀವನಕ್ಕೆ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.' },
  
  // Contact Page
  contactUs: { en: 'Contact Us', kn: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ' },
  getInTouch: { en: 'Get in Touch', kn: 'ಸಂಪರ್ಕದಲ್ಲಿರಿ' },
  name: { en: 'Name', kn: 'ಹೆಸರು' },
  email: { en: 'Email', kn: 'ಇಮೇಲ್' },
  message: { en: 'Message', kn: 'ಸಂದೇಶ' },
  send: { en: 'Send Message', kn: 'ಸಂದೇಶ ಕಳುಹಿಸಿ' },
  phone: { en: 'Phone', kn: 'ಫೋನ್' },
  address: { en: 'Address', kn: 'ವಿಳಾಸ' },
  
  // Auth
  selectRole: { en: 'Select Role', kn: 'ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
  teacher: { en: 'Teacher', kn: 'ಶಿಕ್ಷಕ' },
  parent: { en: 'Parent', kn: 'ಪೋಷಕ' },
  student: { en: 'Student', kn: 'ವಿದ್ಯಾರ್ಥಿ' },
  password: { en: 'Password', kn: 'ಪಾಸ್‌ವರ್ಡ್' },
  confirmPassword: { en: 'Confirm Password', kn: 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ' },
  dontHaveAccount: { en: "Don't have an account?", kn: 'ಖಾತೆ ಇಲ್ಲವೇ?' },
  alreadyHaveAccount: { en: 'Already have an account?', kn: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?' },
  
  // Dashboard
  welcomeBack: { en: 'Welcome Back', kn: 'ಮರಳಿ ಸ್ವಾಗತ' },
  yourMarks: { en: 'Your Marks', kn: 'ನಿಮ್ಮ ಅಂಕಗಳು' },
  subject: { en: 'Subject', kn: 'ವಿಷಯ' },
  marks: { en: 'Marks', kn: 'ಅಂಕಗಳು' },
  grade: { en: 'Grade', kn: 'ದರ್ಜೆ' },
  uploadMarks: { en: 'Upload Marks', kn: 'ಅಂಕಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ' },
  studentName: { en: 'Student Name', kn: 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು' },
  studentGrade: { en: 'Student Grade', kn: 'ವಿದ್ಯಾರ್ಥಿಯ ದರ್ಜೆ' },
  saveMarks: { en: 'Save Marks', kn: 'ಅಂಕಗಳನ್ನು ಉಳಿಸಿ' },
  noMarksYet: { en: 'No marks uploaded yet', kn: 'ಇನ್ನೂ ಯಾವುದೇ ಅಂಕಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ' },
  
  // Footer
  quickLinks: { en: 'Quick Links', kn: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು' },
  contactInfo: { en: 'Contact Info', kn: 'ಸಂಪರ್ಕ ಮಾಹಿತಿ' },
  followUs: { en: 'Follow Us', kn: 'ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ' },
  allRightsReserved: { en: 'All Rights Reserved', kn: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
