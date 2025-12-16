import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useContent } from '@/contexts/ContentContext';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, ArrowLeft, Plus, Trash2, Image, Video, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

const EventDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const { events, updateEvent } = useContent();
  const { user, isAdmin } = useAuth();
  
  const event = events.find(e => e.id === id);
  
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [editedDetails, setEditedDetails] = useState({
    descriptionEn: event?.description?.en || '',
    descriptionKn: event?.description?.kn || '',
  });

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16 md:pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Event Not Found</h1>
            <Button onClick={() => navigate('/about#events')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Events
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const dataUrl = readerEvent.target?.result as string;
      const updatedImages = [...(event.images || []), { id: `img_${Date.now()}`, url: dataUrl }];
      updateEvent(event.id, { images: updatedImages });
      toast({ title: 'Success', description: 'Image added successfully' });
    };
    reader.readAsDataURL(file);
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) {
      toast({ title: 'Error', description: 'Please enter an image URL', variant: 'destructive' });
      return;
    }
    const updatedImages = [...(event.images || []), { id: `img_${Date.now()}`, url: newImageUrl }];
    updateEvent(event.id, { images: updatedImages });
    setNewImageUrl('');
    toast({ title: 'Success', description: 'Image added successfully' });
  };

  const handleDeleteImage = (imageId: string) => {
    const updatedImages = (event.images || []).filter(img => img.id !== imageId);
    updateEvent(event.id, { images: updatedImages });
    toast({ title: 'Success', description: 'Image deleted successfully' });
  };

  const handleAddVideo = () => {
    if (!newVideoUrl.trim() || !newVideoTitle.trim()) {
      toast({ title: 'Error', description: 'Please enter video URL and title', variant: 'destructive' });
      return;
    }
    const updatedVideos = [...(event.videos || []), { 
      id: `vid_${Date.now()}`, 
      url: newVideoUrl, 
      title: newVideoTitle 
    }];
    updateEvent(event.id, { videos: updatedVideos });
    setNewVideoUrl('');
    setNewVideoTitle('');
    toast({ title: 'Success', description: 'Video added successfully' });
  };

  const handleDeleteVideo = (videoId: string) => {
    const updatedVideos = (event.videos || []).filter(vid => vid.id !== videoId);
    updateEvent(event.id, { videos: updatedVideos });
    toast({ title: 'Success', description: 'Video deleted successfully' });
  };

  const handleSaveDetails = () => {
    updateEvent(event.id, {
      description: {
        en: editedDetails.descriptionEn,
        kn: editedDetails.descriptionKn,
      }
    });
    setIsEditingDetails(false);
    toast({ title: 'Success', description: 'Event details updated successfully' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Hero Section */}
        <section className="hero-gradient py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/about#events')}
              className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {language === 'en' ? 'Back to Events' : 'ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಹಿಂತಿರುಗಿ'}
            </Button>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-primary-foreground/20 text-primary-foreground px-6 py-3 rounded-xl text-center">
                <div className="text-2xl font-bold">{event.date.split(' ')[1] || event.date}</div>
                <div className="text-sm opacity-80">{event.date.split(' ')[0]}</div>
              </div>
              <div>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
                  {event.title[language]}
                </h1>
              </div>
            </div>
          </div>
        </section>

        {/* Event Details */}
        <section className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Description */}
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-heading text-2xl font-bold text-foreground flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    {language === 'en' ? 'Event Details' : 'ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು'}
                  </h2>
                  {isAdmin && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        if (isEditingDetails) {
                          handleSaveDetails();
                        } else {
                          setEditedDetails({
                            descriptionEn: event.description?.en || '',
                            descriptionKn: event.description?.kn || '',
                          });
                          setIsEditingDetails(true);
                        }
                      }}
                    >
                      {isEditingDetails ? 'Save' : 'Edit'}
                    </Button>
                  )}
                </div>
                
                {isEditingDetails && isAdmin ? (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Description (English)</label>
                      <Textarea
                        value={editedDetails.descriptionEn}
                        onChange={(e) => setEditedDetails(prev => ({ ...prev, descriptionEn: e.target.value }))}
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Description (Kannada)</label>
                      <Textarea
                        value={editedDetails.descriptionKn}
                        onChange={(e) => setEditedDetails(prev => ({ ...prev, descriptionKn: e.target.value }))}
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {event.description?.[language] || (language === 'en' ? 'No details available.' : 'ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ.')}
                  </p>
                )}
              </div>

              {/* Event Images */}
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading text-2xl font-bold text-foreground flex items-center gap-2">
                    <Image className="h-6 w-6 text-primary" />
                    {language === 'en' ? 'Event Photos' : 'ಕಾರ್ಯಕ್ರಮದ ಫೋಟೋಗಳು'}
                  </h2>
                </div>

                {/* Admin Add Image Form */}
                {isAdmin && (
                  <div className="bg-muted rounded-xl p-4 mb-6 space-y-3">
                    <div className="flex gap-2 items-center">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileUpload}
                        className="cursor-pointer flex-1"
                      />
                      <span className="text-muted-foreground text-sm">or</span>
                    </div>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Image URL"
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleAddImage} disabled={!newImageUrl.trim()}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add URL
                      </Button>
                    </div>
                  </div>
                )}

                {/* Images Grid */}
                {event.images && event.images.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {event.images.map((image) => (
                      <div key={image.id} className="relative group">
                        <img
                          src={image.url}
                          alt="Event photo"
                          className="w-full h-48 object-cover rounded-xl"
                        />
                        {isAdmin && (
                          <button
                            onClick={() => handleDeleteImage(image.id)}
                            className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    {language === 'en' ? 'No photos available yet.' : 'ಇನ್ನೂ ಯಾವುದೇ ಫೋಟೋಗಳು ಲಭ್ಯವಿಲ್ಲ.'}
                  </p>
                )}
              </div>

              {/* Event Videos */}
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading text-2xl font-bold text-foreground flex items-center gap-2">
                    <Video className="h-6 w-6 text-primary" />
                    {language === 'en' ? 'Event Videos' : 'ಕಾರ್ಯಕ್ರಮದ ವೀಡಿಯೊಗಳು'}
                  </h2>
                </div>

                {/* Admin Add Video Form */}
                {isAdmin && (
                  <div className="bg-muted rounded-xl p-4 mb-6">
                    <div className="grid gap-2 md:grid-cols-3">
                      <Input
                        placeholder="Video Title"
                        value={newVideoTitle}
                        onChange={(e) => setNewVideoTitle(e.target.value)}
                      />
                      <Input
                        placeholder="Video URL (YouTube embed URL)"
                        value={newVideoUrl}
                        onChange={(e) => setNewVideoUrl(e.target.value)}
                      />
                      <Button onClick={handleAddVideo}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add Video
                      </Button>
                    </div>
                  </div>
                )}

                {/* Videos Grid */}
                {event.videos && event.videos.length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-6">
                    {event.videos.map((video) => (
                      <div key={video.id} className="relative group">
                        <div className="bg-muted rounded-xl overflow-hidden">
                          <iframe
                            src={video.url}
                            title={video.title}
                            className="w-full aspect-video"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <h3 className="font-medium text-foreground">{video.title}</h3>
                          {isAdmin && (
                            <button
                              onClick={() => handleDeleteVideo(video.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    {language === 'en' ? 'No videos available yet.' : 'ಇನ್ನೂ ಯಾವುದೇ ವೀಡಿಯೊಗಳು ಲಭ್ಯವಿಲ್ಲ.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EventDetails;