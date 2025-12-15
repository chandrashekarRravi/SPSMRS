import { Users, GraduationCap, Award, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const SchoolStats = () => {
  const { t } = useLanguage();

  const stats = [
    { 
      icon: Users, 
      value: '2000+', 
      label: { en: 'Students', kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು' },
      color: 'from-blue-500 to-blue-600'
    },
    { 
      icon: GraduationCap, 
      value: '150+', 
      label: { en: 'Faculty Members', kn: 'ಅಧ್ಯಾಪಕರು' },
      color: 'from-green-500 to-green-600'
    },
    { 
      icon: Award, 
      value: '38+', 
      label: { en: 'Years of Excellence', kn: 'ಶ್ರೇಷ್ಠತೆಯ ವರ್ಷಗಳು' },
      color: 'from-amber-500 to-amber-600'
    },
    { 
      icon: BookOpen, 
      value: '50+', 
      label: { en: 'Courses Offered', kn: 'ನೀಡಲಾದ ಕೋರ್ಸ್‌ಗಳು' },
      color: 'from-purple-500 to-purple-600'
    },
  ];

  const { language } = useLanguage();

  return (
    <section className="bg-muted py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">
            {language === 'en' ? 'Our School at a Glance' : 'ನಮ್ಮ ಶಾಲೆಯ ಒಂದು ನೋಟ'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'en' ? 'Numbers that speak for our commitment to education' : 'ಶಿಕ್ಷಣಕ್ಕೆ ನಮ್ಮ ಬದ್ಧತೆಯನ್ನು ಹೇಳುವ ಸಂಖ್ಯೆಗಳು'}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 text-center card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm font-medium">
                {stat.label[language]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchoolStats;
