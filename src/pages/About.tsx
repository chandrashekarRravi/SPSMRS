import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { Target, Eye, Heart, Users, Award, BookOpen, Calendar, ArrowRight } from 'lucide-react';

const About = () => {
  const { t, language } = useLanguage();
  const { events } = useContent();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === '#events') {
      const element = document.getElementById('events');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const values = [
    { icon: Heart, title: 'Integrity', desc: 'Building character through honesty and ethical behavior' },
    { icon: Users, title: 'Community', desc: 'Fostering a supportive and inclusive environment' },
    { icon: Award, title: 'Excellence', desc: 'Striving for the highest standards in all endeavors' },
    { icon: BookOpen, title: 'Lifelong Learning', desc: 'Cultivating curiosity and love for knowledge' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="hero-gradient py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              {t('aboutTitle')}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              {t('heroDescription')}
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              {/* Mission */}
              <div className="bg-card rounded-2xl p-8 md:p-10 card-shadow hover:card-shadow-hover transition-shadow">
                <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t('ourMission')}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('missionText')}
                </p>
              </div>

              {/* Vision */}
              <div className="bg-card rounded-2xl p-8 md:p-10 card-shadow hover:card-shadow-hover transition-shadow">
                <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t('ourVision')}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t('visionText')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
              {t('ourValues')}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl p-6 text-center card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl hero-gradient flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Upcoming Events Section */}
        <section id="events" className="py-16 md:py-24 bg-background scroll-mt-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="w-16 h-16 rounded-2xl hero-gradient flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-primary-foreground" />
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {language === 'en' ? 'Upcoming Events' : 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು'}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {language === 'en' 
                  ? 'Stay updated with our school activities and important dates' 
                  : 'ನಮ್ಮ ಶಾಲೆಯ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಪ್ರಮುಖ ದಿನಾಂಕಗಳೊಂದಿಗೆ ನವೀಕೃತವಾಗಿರಿ'}
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <div
                  key={event.id}
                  onClick={() => navigate(`/event/${event.id}`)}
                  className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-center min-w-[70px]">
                      <div className="text-lg font-bold">{event.date.split(' ')[1] || event.date}</div>
                      <div className="text-xs opacity-80">{event.date.split(' ')[0]}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {event.title[language]}
                      </h3>
                      {event.description && (
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                          {event.description[language]}
                        </p>
                      )}
                      <div className="flex items-center gap-1 text-primary text-sm mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        {language === 'en' ? 'View Details' : 'ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ'}
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                  Our Heritage
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 1985, Chaitanya Gurukula has been a beacon of educational excellence for nearly four decades. 
                  What began as a small institution with just 50 students has grown into a premier educational establishment 
                  serving over 2,000 students from diverse backgrounds.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our name "Gurukula" reflects our commitment to the ancient Indian tradition of holistic education, 
                  where students learn not just academic subjects but also life skills, values, and character building 
                  under the guidance of dedicated teachers.
                </p>
                <div className="grid grid-cols-3 gap-6 pt-4">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-heading font-bold text-primary">38+</div>
                    <div className="text-muted-foreground text-sm">Years of Excellence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-heading font-bold text-primary">2000+</div>
                    <div className="text-muted-foreground text-sm">Students</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-heading font-bold text-primary">150+</div>
                    <div className="text-muted-foreground text-sm">Faculty Members</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80"
                  alt="School building"
                  className="rounded-2xl card-shadow"
                />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 hero-gradient rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
