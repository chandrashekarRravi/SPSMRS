import { Newspaper, ArrowRight, Calendar } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
const NewsSection = () => {
  const { language } = useLanguage();
  const { news } = useContent();
  const navigate = useNavigate();

  if (news.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Newspaper className="h-4 w-4" />
            {language === 'en' ? 'Latest Updates' : 'ಇತ್ತೀಚಿನ ನವೀಕರಣಗಳು'}
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {language === 'en' ? 'School News & Announcements' : 'ಶಾಲಾ ಸುದ್ದಿ ಮತ್ತು ಪ್ರಕಟಣೆಗಳು'}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {language === 'en'
              ? 'Stay updated with the latest happenings, achievements, and announcements from our school.'
              : 'ನಮ್ಮ ಶಾಲೆಯ ಇತ್ತೀಚಿನ ಘಟನೆಗಳು, ಸಾಧನೆಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳೊಂದಿಗೆ ನವೀಕೃತವಾಗಿರಿ.'}
          </p>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.slice(0, 4).map((item) => (
            <article
              key={item.id}
              className="group bg-card rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title[language]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="h-4 w-4" />
                  {item.date}
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title[language]}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {item.excerpt[language]}
                </p>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 p-0 h-auto text-primary hover:text-primary/80"
                  onClick={() => navigate(`/news/${item.id}`)}
                >
                  {language === 'en' ? 'Read More' : 'ಮತ್ತಷ್ಟು ಓದಿ'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;