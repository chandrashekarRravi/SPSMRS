import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Image, Video, X, Play } from 'lucide-react';

const photos = [
  { url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80', category: 'Classroom' },
  { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80', category: 'Campus' },
  { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', category: 'Activities' },
  { url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&q=80', category: 'Students' },
  { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80', category: 'Events' },
  { url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80', category: 'Classroom' },
  { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80', category: 'Library' },
  { url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80', category: 'Study' },
  { url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80', category: 'Campus' },
  { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80', category: 'Activities' },
  { url: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80', category: 'Sports' },
  { url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80', category: 'Events' },
];

const videos = [
  { thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80', title: 'Annual Day 2023', duration: '15:30' },
  { thumbnail: 'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=600&q=80', title: 'Sports Day Highlights', duration: '8:45' },
  { thumbnail: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80', title: 'Science Fair 2023', duration: '12:20' },
  { thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', title: 'Library Tour', duration: '5:15' },
];

const Gallery = () => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="hero-gradient py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-up">
              {t('gallery')}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Explore moments captured at Chaitanya Gurukula
            </p>
          </div>
        </section>

        {/* Gallery Tabs */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="photos" className="w-full">
              <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 gap-2 mb-12 bg-muted p-2 rounded-xl">
                <TabsTrigger
                  value="photos"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-8 py-3"
                >
                  <Image className="h-5 w-5" />
                  {t('photoGallery')}
                </TabsTrigger>
                <TabsTrigger
                  value="videos"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-8 py-3"
                >
                  <Video className="h-5 w-5" />
                  {t('videoGallery')}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="photos" className="mt-0">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {photos.map((photo, index) => (
                    <div
                      key={index}
                      className="relative overflow-hidden rounded-xl card-shadow hover:card-shadow-hover transition-all duration-300 group cursor-pointer"
                      onClick={() => setSelectedImage(photo.url)}
                    >
                      <div className="aspect-square">
                        <img
                          src={photo.url}
                          alt={photo.category}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-4 left-4">
                          <span className="text-primary-foreground font-medium">{photo.category}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="videos" className="mt-0">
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
                        <span className="text-primary-foreground/70 text-sm">{video.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-muted transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-[90vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default Gallery;
