import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { useContent } from '@/contexts/ContentContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, 
  Image, 
  Video,
  Settings, 
  Calendar,
  Plus,
  Trash2,
  Home,
  Info,
  BookOpen,
  Phone,
  Award,
  Quote,
  Newspaper
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const AdminDashboard = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const { 
    events, photos, videos, testimonials, news,
    addEvent, deleteEvent, addPhoto, deletePhoto, addVideo, deleteVideo,
    addTestimonial, deleteTestimonial, addNews, deleteNews
  } = useContent();
  const { toast } = useToast();

  const [newEvent, setNewEvent] = useState({
    date: '',
    titleEn: '',
    titleKn: '',
    descriptionEn: '',
    descriptionKn: '',
  });

  const [newPhoto, setNewPhoto] = useState({
    url: '',
    category: '',
  });

  const [newVideo, setNewVideo] = useState({
    thumbnail: '',
    title: '',
    duration: '',
    videoUrl: '',
  });

  const [newTestimonial, setNewTestimonial] = useState({
    nameEn: '',
    nameKn: '',
    roleEn: '',
    roleKn: '',
    image: '',
    quoteEn: '',
    quoteKn: '',
    rating: 5,
  });

  const [newNews, setNewNews] = useState({
    titleEn: '',
    titleKn: '',
    excerptEn: '',
    excerptKn: '',
    image: '',
    date: '',
    category: '',
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.date || !newEvent.titleEn) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    addEvent({
      date: newEvent.date,
      title: { en: newEvent.titleEn, kn: newEvent.titleKn || newEvent.titleEn },
      description: { en: newEvent.descriptionEn, kn: newEvent.descriptionKn || newEvent.descriptionEn },
    });
    toast({ title: 'Success!', description: 'Event added successfully' });
    setNewEvent({ date: '', titleEn: '', titleKn: '', descriptionEn: '', descriptionKn: '' });
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setNewPhoto({ ...newPhoto, url: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhoto.url || !newPhoto.category) {
      toast({ title: 'Error', description: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    addPhoto(newPhoto);
    toast({ title: 'Success!', description: 'Photo added successfully' });
    setNewPhoto({ url: '', category: '' });
  };

  const handleVideoThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setNewVideo({ ...newVideo, thumbnail: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVideo.thumbnail || !newVideo.title) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    addVideo({ thumbnail: newVideo.thumbnail, title: newVideo.title, duration: newVideo.duration, videoUrl: newVideo.videoUrl });
    toast({ title: 'Success!', description: 'Video added successfully' });
    setNewVideo({ thumbnail: '', title: '', duration: '', videoUrl: '' });
  };

  const handleTestimonialImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setNewTestimonial({ ...newTestimonial, image: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.nameEn || !newTestimonial.quoteEn) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    addTestimonial({
      name: { en: newTestimonial.nameEn, kn: newTestimonial.nameKn || newTestimonial.nameEn },
      role: { en: newTestimonial.roleEn, kn: newTestimonial.roleKn || newTestimonial.roleEn },
      image: newTestimonial.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      quote: { en: newTestimonial.quoteEn, kn: newTestimonial.quoteKn || newTestimonial.quoteEn },
      rating: newTestimonial.rating,
    });
    toast({ title: 'Success!', description: 'Testimonial added successfully' });
    setNewTestimonial({ nameEn: '', nameKn: '', roleEn: '', roleKn: '', image: '', quoteEn: '', quoteKn: '', rating: 5 });
  };

  const handleNewsImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setNewNews({ ...newNews, image: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNews.titleEn || !newNews.date) {
      toast({ title: 'Error', description: 'Please fill required fields', variant: 'destructive' });
      return;
    }
    addNews({
      title: { en: newNews.titleEn, kn: newNews.titleKn || newNews.titleEn },
      excerpt: { en: newNews.excerptEn, kn: newNews.excerptKn || newNews.excerptEn },
      image: newNews.image || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80',
      date: newNews.date,
      category: newNews.category || 'General',
    });
    toast({ title: 'Success!', description: 'News added successfully' });
    setNewNews({ titleEn: '', titleKn: '', excerptEn: '', excerptKn: '', image: '', date: '', category: '' });
  };

  const quickLinks = [
    { icon: Home, label: 'Home Page', path: '/', description: 'View home page' },
    { icon: Info, label: 'About Page', path: '/about', description: 'View about information' },
    { icon: BookOpen, label: 'Education', path: '/education', description: 'View curriculum' },
    { icon: Image, label: 'Gallery', path: '/gallery', description: 'View photos & videos' },
    { icon: Phone, label: 'Contact', path: '/contact', description: 'View contact page' },
  ];

  const stats = [
    { icon: Calendar, label: 'Total Events', value: events.length.toString(), color: 'bg-blue-500' },
    { icon: Image, label: 'Photos', value: photos.length.toString(), color: 'bg-green-500' },
    { icon: Quote, label: 'Testimonials', value: testimonials.length.toString(), color: 'bg-purple-500' },
    { icon: Newspaper, label: 'News', value: news.length.toString(), color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-muted">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        {/* Header */}
        <section className="hero-gradient py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <Settings className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">
                  Admin Dashboard
                </h1>
                <p className="text-primary-foreground/80 mt-1">
                  Welcome, {user?.name} - Manage all school operations
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="container mx-auto px-4 -mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="bg-card rounded-xl p-6 card-shadow">
                <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 py-8">
          <Tabs defaultValue="events" className="w-full">
            <TabsList className="grid w-full grid-cols-6 mb-8">
              <TabsTrigger value="events" className="gap-2">
                <Calendar className="h-4 w-4" />
                <span className="hidden sm:inline">Events</span>
              </TabsTrigger>
              <TabsTrigger value="photos" className="gap-2">
                <Image className="h-4 w-4" />
                <span className="hidden sm:inline">Photos</span>
              </TabsTrigger>
              <TabsTrigger value="videos" className="gap-2">
                <Video className="h-4 w-4" />
                <span className="hidden sm:inline">Videos</span>
              </TabsTrigger>
              <TabsTrigger value="testimonials" className="gap-2">
                <Quote className="h-4 w-4" />
                <span className="hidden sm:inline">Testimonials</span>
              </TabsTrigger>
              <TabsTrigger value="news" className="gap-2">
                <Newspaper className="h-4 w-4" />
                <span className="hidden sm:inline">News</span>
              </TabsTrigger>
              <TabsTrigger value="pages" className="gap-2">
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">Links</span>
              </TabsTrigger>
            </TabsList>

            {/* Events Tab */}
            <TabsContent value="events">
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Event
                  </h2>
                  <form onSubmit={handleAddEvent} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Date (e.g., Jan 15)*</label>
                        <Input value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} placeholder="Dec 25" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Title (English)*</label>
                        <Input value={newEvent.titleEn} onChange={(e) => setNewEvent({ ...newEvent, titleEn: e.target.value })} placeholder="Event title in English" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Title (Kannada)</label>
                      <Input value={newEvent.titleKn} onChange={(e) => setNewEvent({ ...newEvent, titleKn: e.target.value })} placeholder="ಕನ್ನಡದಲ್ಲಿ ಶೀರ್ಷಿಕೆ" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Description (English)</label>
                      <Textarea value={newEvent.descriptionEn} onChange={(e) => setNewEvent({ ...newEvent, descriptionEn: e.target.value })} placeholder="Event description..." />
                    </div>
                    <Button type="submit" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Event
                    </Button>
                  </form>
                </div>

                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    All Events
                  </h2>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Title</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {events.map((event) => (
                          <TableRow key={event.id}>
                            <TableCell className="font-medium">{event.date}</TableCell>
                            <TableCell>{event.title[language]}</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => { deleteEvent(event.id); toast({ title: 'Deleted', description: 'Event removed successfully' }); }}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Photos Tab */}
            <TabsContent value="photos">
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Photo
                  </h2>
                  <form onSubmit={handleAddPhoto} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Upload Image*</label>
                        <Input type="file" accept="image/*" onChange={handlePhotoFileUpload} className="cursor-pointer" />
                        {newPhoto.url && <img src={newPhoto.url} alt="Preview" className="w-20 h-20 object-cover rounded-lg mt-2" />}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Category*</label>
                        <Input value={newPhoto.category} onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })} placeholder="e.g., Campus, Events, Sports" required />
                      </div>
                    </div>
                    <Button type="submit" className="gap-2" disabled={!newPhoto.url}>
                      <Plus className="h-4 w-4" />
                      Add Photo
                    </Button>
                  </form>
                </div>

                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Image className="h-5 w-5" />
                    All Photos ({photos.length})
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {photos.map((photo) => (
                      <div key={photo.id} className="relative group">
                        <img src={photo.url} alt={photo.category} className="w-full aspect-square object-cover rounded-lg" />
                        <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                          <Button variant="destructive" size="sm" onClick={() => { deletePhoto(photo.id); toast({ title: 'Deleted', description: 'Photo removed successfully' }); }}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 text-center">{photo.category}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Videos Tab */}
            <TabsContent value="videos">
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Video
                  </h2>
                  <form onSubmit={handleAddVideo} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Upload Thumbnail*</label>
                        <Input type="file" accept="image/*" onChange={handleVideoThumbnailUpload} className="cursor-pointer" />
                        {newVideo.thumbnail && <img src={newVideo.thumbnail} alt="Thumbnail preview" className="w-20 h-20 object-cover rounded-lg mt-2" />}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Title*</label>
                        <Input value={newVideo.title} onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })} placeholder="Video title" required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Video URL (YouTube embed)</label>
                        <Input value={newVideo.videoUrl} onChange={(e) => setNewVideo({ ...newVideo, videoUrl: e.target.value })} placeholder="https://youtube.com/embed/..." />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Duration</label>
                        <Input value={newVideo.duration} onChange={(e) => setNewVideo({ ...newVideo, duration: e.target.value })} placeholder="5:30" />
                      </div>
                    </div>
                    <Button type="submit" className="gap-2" disabled={!newVideo.thumbnail}>
                      <Plus className="h-4 w-4" />
                      Add Video
                    </Button>
                  </form>
                </div>

                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    All Videos ({videos.length})
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {videos.map((video) => (
                      <div key={video.id} className="relative group">
                        <img src={video.thumbnail} alt={video.title} className="w-full aspect-video object-cover rounded-lg" />
                        <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                          <Button variant="destructive" size="sm" onClick={() => { deleteVideo(video.id); toast({ title: 'Deleted', description: 'Video removed successfully' }); }}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-sm text-foreground mt-2 font-medium truncate">{video.title}</p>
                        <p className="text-xs text-muted-foreground">{video.duration}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Testimonials Tab */}
            <TabsContent value="testimonials">
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Testimonial
                  </h2>
                  <form onSubmit={handleAddTestimonial} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Name (English)*</label>
                        <Input value={newTestimonial.nameEn} onChange={(e) => setNewTestimonial({ ...newTestimonial, nameEn: e.target.value })} placeholder="Full name" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Name (Kannada)</label>
                        <Input value={newTestimonial.nameKn} onChange={(e) => setNewTestimonial({ ...newTestimonial, nameKn: e.target.value })} placeholder="ಕನ್ನಡದಲ್ಲಿ ಹೆಸರು" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Role (English)*</label>
                        <Input value={newTestimonial.roleEn} onChange={(e) => setNewTestimonial({ ...newTestimonial, roleEn: e.target.value })} placeholder="e.g., Parent, Alumni (Batch 2020)" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Role (Kannada)</label>
                        <Input value={newTestimonial.roleKn} onChange={(e) => setNewTestimonial({ ...newTestimonial, roleKn: e.target.value })} placeholder="ಪೋಷಕರು" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Photo</label>
                        <Input type="file" accept="image/*" onChange={handleTestimonialImageUpload} className="cursor-pointer" />
                        {newTestimonial.image && <img src={newTestimonial.image} alt="Preview" className="w-16 h-16 object-cover rounded-full mt-2" />}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Rating (1-5)</label>
                        <Input type="number" min="1" max="5" value={newTestimonial.rating} onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: parseInt(e.target.value) || 5 })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Quote (English)*</label>
                      <Textarea value={newTestimonial.quoteEn} onChange={(e) => setNewTestimonial({ ...newTestimonial, quoteEn: e.target.value })} placeholder="Their testimonial..." required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Quote (Kannada)</label>
                      <Textarea value={newTestimonial.quoteKn} onChange={(e) => setNewTestimonial({ ...newTestimonial, quoteKn: e.target.value })} placeholder="ಕನ್ನಡದಲ್ಲಿ..." />
                    </div>
                    <Button type="submit" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Testimonial
                    </Button>
                  </form>
                </div>

                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Quote className="h-5 w-5" />
                    All Testimonials ({testimonials.length})
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {testimonials.map((t) => (
                      <div key={t.id} className="bg-muted/50 rounded-xl p-4 relative group">
                        <div className="flex items-center gap-3 mb-3">
                          <img src={t.image} alt={t.name[language]} className="w-12 h-12 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-foreground">{t.name[language]}</p>
                            <p className="text-sm text-muted-foreground">{t.role[language]}</p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3">"{t.quote[language]}"</p>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-destructive" onClick={() => { deleteTestimonial(t.id); toast({ title: 'Deleted', description: 'Testimonial removed' }); }}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* News Tab */}
            <TabsContent value="news">
              <div className="space-y-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add News Article
                  </h2>
                  <form onSubmit={handleAddNews} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Title (English)*</label>
                        <Input value={newNews.titleEn} onChange={(e) => setNewNews({ ...newNews, titleEn: e.target.value })} placeholder="News headline" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Title (Kannada)</label>
                        <Input value={newNews.titleKn} onChange={(e) => setNewNews({ ...newNews, titleKn: e.target.value })} placeholder="ಕನ್ನಡದಲ್ಲಿ ಶೀರ್ಷಿಕೆ" />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Date*</label>
                        <Input value={newNews.date} onChange={(e) => setNewNews({ ...newNews, date: e.target.value })} placeholder="Dec 15, 2024" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Category</label>
                        <Input value={newNews.category} onChange={(e) => setNewNews({ ...newNews, category: e.target.value })} placeholder="Achievement, Events, etc." />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Image</label>
                        <Input type="file" accept="image/*" onChange={handleNewsImageUpload} className="cursor-pointer" />
                      </div>
                    </div>
                    {newNews.image && <img src={newNews.image} alt="Preview" className="w-32 h-20 object-cover rounded-lg" />}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Excerpt (English)</label>
                      <Textarea value={newNews.excerptEn} onChange={(e) => setNewNews({ ...newNews, excerptEn: e.target.value })} placeholder="Brief summary..." />
                    </div>
                    <Button type="submit" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add News
                    </Button>
                  </form>
                </div>

                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Newspaper className="h-5 w-5" />
                    All News ({news.length})
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {news.map((n) => (
                      <div key={n.id} className="bg-muted/50 rounded-xl overflow-hidden relative group">
                        <img src={n.image} alt={n.title[language]} className="w-full h-32 object-cover" />
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-primary font-medium">{n.category}</span>
                            <span className="text-xs text-muted-foreground">{n.date}</span>
                          </div>
                          <p className="font-medium text-foreground line-clamp-2">{n.title[language]}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => { deleteNews(n.id); toast({ title: 'Deleted', description: 'News removed' }); }}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Quick Links Tab */}
            <TabsContent value="pages">
              <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                <h2 className="font-heading text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Quick Access to All Pages
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {quickLinks.map((link, index) => (
                    <Link
                      key={index}
                      to={link.path}
                      className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <link.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{link.label}</p>
                        <p className="text-sm text-muted-foreground">{link.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;