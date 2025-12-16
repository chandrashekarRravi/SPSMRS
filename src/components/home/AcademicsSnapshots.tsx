import { useState, useEffect } from 'react';
import { Microscope, Palette, Trophy, Globe, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const programs = [
  {
    icon: Microscope,
    title: { en: 'STEM Excellence', kn: 'STEM ಶ್ರೇಷ್ಠತೆ' },
    description: { en: 'Cutting-edge science and technology programs with hands-on labs and research projects.', kn: 'ಪ್ರಾಯೋಗಿಕ ಪ್ರಯೋಗಾಲಯಗಳು ಮತ್ತು ಸಂಶೋಧನಾ ಯೋಜನೆಗಳೊಂದಿಗೆ ಅತ್ಯಾಧುನಿಕ ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಕಾರ್ಯಕ್ರಮಗಳು.' },
    images: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&q=80',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
      'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600&q=80',
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Palette,
    title: { en: 'Creative Arts', kn: 'ಸೃಜನಾತ್ಮಕ ಕಲೆಗಳು' },
    description: { en: 'Nurturing artistic talent through music, dance, drama, and visual arts programs.', kn: 'ಸಂಗೀತ, ನೃತ್ಯ, ನಾಟಕ ಮತ್ತು ದೃಶ್ಯ ಕಲೆ ಕಾರ್ಯಕ್ರಮಗಳ ಮೂಲಕ ಕಲಾತ್ಮಕ ಪ್ರತಿಭೆಯನ್ನು ಪೋಷಿಸುವುದು.' },
    images: [
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80',
      'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80',
      'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80',
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Trophy,
    title: { en: 'Sports Academy', kn: 'ಕ್ರೀಡಾ ಅಕಾಡೆಮಿ' },
    description: { en: 'Championship-level athletic programs with professional coaching and facilities.', kn: 'ವೃತ್ತಿಪರ ತರಬೇತಿ ಮತ್ತು ಸೌಲಭ್ಯಗಳೊಂದಿಗೆ ಚಾಂಪಿಯನ್‌ಶಿಪ್ ಮಟ್ಟದ ಕ್ರೀಡಾ ಕಾರ್ಯಕ್ರಮಗಳು.' },
    images: [
      'https://images.unsplash.com/photo-1461896836934- voices-52aa2843e9?w=600&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
      'https://images.unsplash.com/photo-1544298621-77b4a194c0c3?w=600&q=80',
    ],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Globe,
    title: { en: 'Global Exposure', kn: 'ಜಾಗತಿಕ ಅನುಭವ' },
    description: { en: 'International exchange programs and cultural immersion experiences.', kn: 'ಅಂತರಾಷ್ಟ್ರೀಯ ವಿನಿಮಯ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಮುಳುಗುವಿಕೆ ಅನುಭವಗಳು.' },
    images: [
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80',
      'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&q=80',
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=600&q=80',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80',
    ],
    color: 'from-green-500 to-teal-500',
  },
];

const ImageCarousel = ({ images, title }: { images: string[]; title: string }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden group">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`${title} ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-primary-foreground w-4' : 'bg-primary-foreground/50'
            }`}
          />
        ))}
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/20 hover:bg-background/40 text-primary-foreground"
        onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/20 hover:bg-background/40 text-primary-foreground"
        onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
};

const AcademicsSnapshots = () => {
  const { language } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <BookOpen className="h-4 w-4" />
            {language === 'en' ? 'Our Signature Programs' : 'ನಮ್ಮ ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳು'}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {language === 'en' ? 'A Future-Focused Education' : 'ಭವಿಷ್ಯ-ಕೇಂದ್ರಿತ ಶಿಕ್ಷಣ'}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === 'en'
              ? 'Discover our specialized programs designed to unlock every student\'s potential.'
              : 'ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯ ಸಾಮರ್ಥ್ಯವನ್ನು ಬಿಚ್ಚಿಡಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ನಮ್ಮ ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.'}
          </p>
        </div>

        {/* Programs - 4 Separate Sections */}
        <div className="space-y-16">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 items-center`}
            >
              {/* Image Carousel */}
              <div className="w-full lg:w-1/2">
                <ImageCarousel images={program.images} title={program.title[language]} />
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center`}>
                  <program.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
                  {program.title[language]}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {program.description[language]}
                </p>
                <div className="flex flex-wrap gap-3">
                  {index === 0 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">Robotics</span>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">Coding</span>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">Science Labs</span>
                    </>
                  )}
                  {index === 1 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">Music</span>
                      <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">Dance</span>
                      <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm">Drama</span>
                    </>
                  )}
                  {index === 2 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-sm">Cricket</span>
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-sm">Football</span>
                      <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 text-sm">Athletics</span>
                    </>
                  )}
                  {index === 3 && (
                    <>
                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">Exchanges</span>
                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">Languages</span>
                      <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">Culture</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicsSnapshots;