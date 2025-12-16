import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: { en: 'Priya Sharma', kn: 'ಪ್ರಿಯಾ ಶರ್ಮಾ' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    quote: {
      en: 'Chaitanya Gurukula transformed my child\'s learning experience. The teachers are incredibly dedicated and the holistic approach to education is truly remarkable.',
      kn: 'ಚೈತನ್ಯ ಗುರುಕುಲವು ನನ್ನ ಮಗುವಿನ ಕಲಿಕೆಯ ಅನುಭವವನ್ನು ಬದಲಾಯಿಸಿದೆ. ಶಿಕ್ಷಕರು ಅತ್ಯಂತ ಸಮರ್ಪಿತರಾಗಿದ್ದಾರೆ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕೆ ಸಮಗ್ರ ವಿಧಾನ ನಿಜವಾಗಿಯೂ ಗಮನಾರ್ಹವಾಗಿದೆ.',
    },
    rating: 5,
  },
  {
    id: 2,
    name: { en: 'Rajesh Kumar', kn: 'ರಾಜೇಶ್ ಕುಮಾರ್' },
    role: { en: 'Alumni (Batch 2018)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2018 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    quote: {
      en: 'The values and education I received here laid the foundation for my success. I\'m now pursuing my dream career in engineering, all thanks to this incredible institution.',
      kn: 'ನಾನು ಇಲ್ಲಿ ಪಡೆದ ಮೌಲ್ಯಗಳು ಮತ್ತು ಶಿಕ್ಷಣವು ನನ್ನ ಯಶಸ್ಸಿಗೆ ಅಡಿಪಾಯ ಹಾಕಿತು. ಈ ಅದ್ಭುತ ಸಂಸ್ಥೆಯ ಕೃಪೆಯಿಂದ ನಾನು ಇಂಜಿನಿಯರಿಂಗ್‌ನಲ್ಲಿ ನನ್ನ ಕನಸಿನ ವೃತ್ತಿಯನ್ನು ಅನುಸರಿಸುತ್ತಿದ್ದೇನೆ.',
    },
    rating: 5,
  },
  {
    id: 3,
    name: { en: 'Lakshmi Devi', kn: 'ಲಕ್ಷ್ಮಿ ದೇವಿ' },
    role: { en: 'Parent', kn: 'ಪೋಷಕರು' },
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    quote: {
      en: 'What sets this school apart is the perfect balance between academics and extracurricular activities. My daughter has flourished in every way possible.',
      kn: 'ಈ ಶಾಲೆಯನ್ನು ವಿಶೇಷವಾಗಿಸುವುದು ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಪಠ್ಯೇತರ ಚಟುವಟಿಕೆಗಳ ನಡುವಿನ ಪರಿಪೂರ್ಣ ಸಮತೋಲನ. ನನ್ನ ಮಗಳು ಎಲ್ಲಾ ರೀತಿಯಲ್ಲಿ ಅರಳಿದ್ದಾಳೆ.',
    },
    rating: 5,
  },
  {
    id: 4,
    name: { en: 'Arun Hegde', kn: 'ಅರುಣ್ ಹೆಗ್ಡೆ' },
    role: { en: 'Alumni (Batch 2015)', kn: 'ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿ (2015 ಬ್ಯಾಚ್)' },
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    quote: {
      en: 'The discipline, respect, and knowledge I gained at Chaitanya Gurukula continue to guide me. It\'s more than a school—it\'s a family.',
      kn: 'ಚೈತನ್ಯ ಗುರುಕುಲದಲ್ಲಿ ನಾನು ಪಡೆದ ಶಿಸ್ತು, ಗೌರವ ಮತ್ತು ಜ್ಞಾನವು ನನಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಿದೆ. ಇದು ಶಾಲೆಗಿಂತ ಹೆಚ್ಚು—ಇದು ಒಂದು ಕುಟುಂಬ.',
    },
    rating: 5,
  },
];

const Testimonials = () => {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            <Quote className="h-4 w-4" />
            {language === 'en' ? 'Testimonials' : 'ಪ್ರಶಂಸಾಪತ್ರಗಳು'}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {language === 'en' ? 'Voices of Chaitanya Gurukula' : 'ಚೈತನ್ಯ ಗುರುಕುಲದ ಧ್ವನಿಗಳು'}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === 'en'
              ? 'Hear from our community of parents, students, and alumni about their experiences.'
              : 'ಅವರ ಅನುಭವಗಳ ಬಗ್ಗೆ ನಮ್ಮ ಪೋಷಕರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿಗಳ ಸಮುದಾಯದಿಂದ ಕೇಳಿ.'}
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card rounded-3xl p-8 md:p-12 card-shadow">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 md:left-12 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <Quote className="h-6 w-6 text-primary-foreground" />
            </div>

            {/* Content */}
            <div className="pt-4">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 font-medium">
                "{currentTestimonial.quote[language]}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name[language]}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-primary/20"
                />
                <div>
                  <h4 className="font-heading font-bold text-foreground text-lg">
                    {currentTestimonial.name[language]}
                  </h4>
                  <p className="text-muted-foreground">{currentTestimonial.role[language]}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(index);
                    }}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-primary w-8'
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToPrev}
                  className="rounded-full"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={goToNext}
                  className="rounded-full"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
