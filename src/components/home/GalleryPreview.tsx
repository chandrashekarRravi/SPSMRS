import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const photos = [
  'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80',
  'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&q=80',
  'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&q=80',
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80',
];

const videos = [
  {
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
    title: 'Annual Day 2023',
  },
  {
    thumbnail: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80',
    title: 'Sports Day Highlights',
  },
];

const GalleryPreview = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Photo Gallery */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              {t('photoGallery')}
            </h2>
            <Button variant="ghost" asChild className="gap-2">
              <Link to="/gallery">
                {t('viewAll')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {photos.map((photo, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-xl card-shadow hover:card-shadow-hover transition-all duration-300 group ${
                  index === 0 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={photo}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Video Gallery */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
              {t('videoGallery')}
            </h2>
            <Button variant="ghost" asChild className="gap-2">
              <Link to="/gallery">
                {t('viewAll')} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {videos.map((video, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl card-shadow hover:card-shadow-hover transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="h-8 w-8 text-secondary-foreground fill-current ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent">
                  <h3 className="text-primary-foreground font-semibold text-lg">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
