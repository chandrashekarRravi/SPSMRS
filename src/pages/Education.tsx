import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Baby, BookOpen, GraduationCap, CheckCircle } from 'lucide-react';

const Education = () => {
  const { t } = useLanguage();

  const sections = {
    preschool: {
      icon: Baby,
      title: t('preSchool'),
      description: t('preSchoolDesc'),
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
      ageGroup: '2.5 - 5 years',
      features: [
        'Play-based learning curriculum',
        'Montessori teaching methods',
        'Art and music programs',
        'Physical development activities',
        'Social skills development',
        'Language and literacy foundations',
      ],
    },
    primary: {
      icon: BookOpen,
      title: t('primarySchool'),
      description: t('primarySchoolDesc'),
      image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
      ageGroup: '5 - 11 years (Grades 1-5)',
      features: [
        'Comprehensive core curriculum',
        'Science and mathematics focus',
        'Language arts and reading',
        'Computer literacy programs',
        'Sports and physical education',
        'Creative arts and crafts',
      ],
    },
    highschool: {
      icon: GraduationCap,
      title: t('highSchool'),
      description: t('highSchoolDesc'),
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
      ageGroup: '11 - 18 years (Grades 6-12)',
      features: [
        'CBSE/State board curriculum',
        'Science, Commerce, Arts streams',
        'Career counseling services',
        'Competitive exam preparation',
        'Leadership development programs',
        'Community service initiatives',
      ],
    },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="hero-gradient py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              {t('education')}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Comprehensive education programs designed to nurture every stage of your child's development
            </p>
          </div>
        </section>

        {/* Education Tabs */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="preschool" className="w-full">
              <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-3 gap-2 mb-12 bg-muted p-2 rounded-xl">
                <TabsTrigger
                  value="preschool"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-6 py-3"
                >
                  <Baby className="h-5 w-5" />
                  <span className="hidden sm:inline">{t('preSchool')}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="primary"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-6 py-3"
                >
                  <BookOpen className="h-5 w-5" />
                  <span className="hidden sm:inline">{t('primarySchool')}</span>
                </TabsTrigger>
                <TabsTrigger
                  value="highschool"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-6 py-3"
                >
                  <GraduationCap className="h-5 w-5" />
                  <span className="hidden sm:inline">{t('highSchool')}</span>
                </TabsTrigger>
              </TabsList>

              {Object.entries(sections).map(([key, section]) => (
                <TabsContent key={key} value={key} className="mt-0">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="order-2 lg:order-1 space-y-6">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 rounded-full text-secondary-foreground">
                        <section.icon className="h-5 w-5" />
                        <span className="font-medium">{section.ageGroup}</span>
                      </div>
                      <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                        {section.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {section.description}
                      </p>
                      <div className="space-y-3 pt-4">
                        {section.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                            <span className="text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="order-1 lg:order-2 relative">
                      <img
                        src={section.image}
                        alt={section.title}
                        className="rounded-2xl card-shadow w-full"
                      />
                      <div className="absolute -bottom-6 -right-6 w-32 h-32 gold-gradient rounded-2xl -z-10" />
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Join Our Family?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Give your child the gift of quality education. Contact us today to learn more about 
              admissions and schedule a campus tour.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-lg"
            >
              {t('applyNow')}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Education;
