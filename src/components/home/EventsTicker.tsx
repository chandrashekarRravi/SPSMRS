import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar } from 'lucide-react';

const events = [
  { date: 'Dec 15', title: { en: 'Annual Day Celebration', kn: 'ವಾರ್ಷಿಕ ದಿನ ಆಚರಣೆ' } },
  { date: 'Dec 20', title: { en: 'Christmas Carnival', kn: 'ಕ್ರಿಸ್ಮಸ್ ಕಾರ್ನಿವಲ್' } },
  { date: 'Jan 5', title: { en: 'Science Exhibition', kn: 'ವಿಜ್ಞಾನ ಪ್ರದರ್ಶನ' } },
  { date: 'Jan 15', title: { en: 'Sports Meet', kn: 'ಕ್ರೀಡಾಕೂಟ' } },
  { date: 'Jan 26', title: { en: 'Republic Day Program', kn: 'ಗಣರಾಜ್ಯೋತ್ಸವ ಕಾರ್ಯಕ್ರಮ' } },
  { date: 'Feb 10', title: { en: 'Parent-Teacher Meeting', kn: 'ಪೋಷಕ-ಶಿಕ್ಷಕ ಸಭೆ' } },
];

const EventsTicker = () => {
  const { language, t } = useLanguage();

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
            <div
              key={index}
              className="flex-shrink-0 px-8 py-2 flex items-center gap-4"
            >
              <span className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {event.date}
              </span>
              <span className="text-primary-foreground whitespace-nowrap">
                {event.title[language]}
              </span>
              <span className="text-primary-foreground/30">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsTicker;
