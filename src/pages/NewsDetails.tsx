import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { ArrowLeft, Calendar, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const NewsDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { news } = useContent();

  const newsItem = news.find((item) => item.id === id);

  if (!newsItem) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              {language === 'en' ? 'News not found' : 'ಸುದ್ದಿ ಕಂಡುಬಂದಿಲ್ಲ'}
            </h1>
            <Button onClick={() => navigate('/')} variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {language === 'en' ? 'Go Back Home' : 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ'}
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <img
            src={newsItem.image}
            alt={newsItem.title[language]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="container mx-auto">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mb-4 text-foreground hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                {language === 'en' ? 'Back' : 'ಹಿಂದೆ'}
              </Button>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium mb-3">
                <Newspaper className="h-3 w-3" />
                {newsItem.category}
              </span>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                {newsItem.title[language]}
              </h1>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2 text-muted-foreground mb-8">
              <Calendar className="h-5 w-5" />
              <span className="text-lg">{newsItem.date}</span>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground text-lg leading-relaxed">
                {newsItem.excerpt[language]}
              </p>
              
              {/* Extended content - you can add more content fields to the news item */}
              <div className="mt-8 p-6 bg-muted/50 rounded-xl">
                <p className="text-muted-foreground">
                  {language === 'en'
                    ? 'For more information about this news, please contact the school administration or visit the school office during working hours.'
                    : 'ಈ ಸುದ್ದಿಯ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ಮಾಹಿತಿಗಾಗಿ, ದಯವಿಟ್ಟು ಶಾಲಾ ಆಡಳಿತವನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಕೆಲಸದ ಸಮಯದಲ್ಲಿ ಶಾಲಾ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewsDetails;
