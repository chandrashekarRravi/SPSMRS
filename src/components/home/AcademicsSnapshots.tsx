import { Microscope, Palette, Trophy, Globe, BookOpen, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const programs = [
  {
    icon: Microscope,
    title: { en: 'STEM Excellence', kn: 'STEM ಶ್ರೇಷ್ಠತೆ' },
    description: { en: 'Cutting-edge science and technology programs', kn: 'ಅತ್ಯಾಧುನಿಕ ವಿಜ್ಞಾನ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ ಕಾರ್ಯಕ್ರಮಗಳು' },
  },
  {
    icon: Palette,
    title: { en: 'Creative Arts', kn: 'ಸೃಜನಾತ್ಮಕ ಕಲೆಗಳು' },
    description: { en: 'Nurturing artistic talent and expression', kn: 'ಕಲಾತ್ಮಕ ಪ್ರತಿಭೆ ಮತ್ತು ಅಭಿವ್ಯಕ್ತಿಯನ್ನು ಪೋಷಿಸುವುದು' },
  },
  {
    icon: Trophy,
    title: { en: 'Sports Academy', kn: 'ಕ್ರೀಡಾ ಅಕಾಡೆಮಿ' },
    description: { en: 'Championship-level athletic programs', kn: 'ಚಾಂಪಿಯನ್‌ಶಿಪ್ ಮಟ್ಟದ ಕ್ರೀಡಾ ಕಾರ್ಯಕ್ರಮಗಳು' },
  },
  {
    icon: Globe,
    title: { en: 'Global Exposure', kn: 'ಜಾಗತಿಕ ಅನುಭವ' },
    description: { en: 'International exchange and cultural programs', kn: 'ಅಂತರಾಷ್ಟ್ರೀಯ ವಿನಿಮಯ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು' },
  },
];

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
              ? 'Discover our specialized programs designed to unlock every student\'s potential and prepare them for tomorrow\'s challenges.'
              : 'ಪ್ರತಿ ವಿದ್ಯಾರ್ಥಿಯ ಸಾಮರ್ಥ್ಯವನ್ನು ಬಿಚ್ಚಿಡಲು ಮತ್ತು ನಾಳೆಯ ಸವಾಲುಗಳಿಗೆ ಅವರನ್ನು ಸಿದ್ಧಪಡಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ನಮ್ಮ ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.'}
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 md:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <program.icon className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                {program.title[language]}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {program.description[language]}
              </p>
            </div>
          ))}
        </div>

        {/* Excellence Banner */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-primary via-primary/90 to-secondary rounded-2xl p-8 md:p-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="h-8 w-8 text-primary-foreground" />
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground">
              {language === 'en' ? 'Excellence in Action' : 'ಕ್ರಿಯೆಯಲ್ಲಿ ಶ್ರೇಷ್ಠತೆ'}
            </h3>
          </div>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            {language === 'en'
              ? 'Join a community where academic rigor meets holistic development, creating well-rounded individuals ready to lead.'
              : 'ಶೈಕ್ಷಣಿಕ ಶ್ರಮ ಮತ್ತು ಸಮಗ್ರ ಅಭಿವೃದ್ಧಿ ಒಟ್ಟಾಗಿ ಬರುವ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ, ಮುನ್ನಡೆಸಲು ಸಿದ್ಧರಾದ ಸರ್ವಾಂಗೀಣ ವ್ಯಕ್ತಿಗಳನ್ನು ರಚಿಸುತ್ತದೆ.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AcademicsSnapshots;
