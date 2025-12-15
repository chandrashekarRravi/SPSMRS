import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Calendar } from 'lucide-react';

const EventsTicker = () => {
  const { language, t } = useLanguage();
  const { events } = useContent();

  // Double the events for seamless loop
  const doubledEvents = [...events, ...events];

  return (
    <section className="bg-primary py-4 overflow-hidden">
      <div className="container mx-auto px-4 mb-2">
        <div className="flex items-center gap-2 text-primary-foreground">
          <Calendar className="h-5 w-5" />
          <span className="font-semibold">{t('upcomingEvents')}:</span>
        </div>
      </div>
      <div className="relative">
        <div className="flex animate-ticker">
          {doubledEvents.map((event, index) => (
            <Link
              key={index}
              to="/about#events"
              className="flex-shrink-0 px-8 py-2 flex items-center gap-4 hover:bg-primary-foreground/10 transition-colors cursor-pointer"
            >
              <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {event.date}
              </span>
              <span className="text-primary-foreground whitespace-nowrap hover:underline">
                {event.title[language]}
              </span>
              <span className="text-primary-foreground/30">•</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsTicker;
