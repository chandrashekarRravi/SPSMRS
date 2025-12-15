import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroCarousel from '@/components/home/HeroCarousel';
import EventsTicker from '@/components/home/EventsTicker';
import SchoolStats from '@/components/home/SchoolStats';
import GalleryPreview from '@/components/home/GalleryPreview';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        <HeroCarousel />
        <EventsTicker />
        <SchoolStats />
        <GalleryPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
