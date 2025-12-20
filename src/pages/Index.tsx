import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroCarousel from '@/components/home/HeroCarousel';
import EventsTicker from '@/components/home/EventsTicker';
import SchoolStats from '@/components/home/SchoolStats';
import AcademicsSnapshots from '@/components/home/AcademicsSnapshots';
import Testimonials from '@/components/home/Testimonials';
import NewsSection from '@/components/home/NewsSection';
import ApplyNowPopup from '@/components/home/ApplyNowPopup';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ApplyNowPopup />
      <main className="flex-1 pt-16 md:pt-20">
        <HeroCarousel />
        <EventsTicker />
        <SchoolStats />
        <AcademicsSnapshots />
        <NewsSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
