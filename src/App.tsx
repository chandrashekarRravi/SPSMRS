import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ContentProvider } from "@/contexts/ContentContext";
import ProtectedRoute from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import About from "./pages/About";
import Education from "./pages/Education";
import Kindergarten from "./pages/education/Kindergarten";
import CBSESchool from "./pages/education/CBSESchool";
import ICSESchool from "./pages/education/ICSESchool";
import PUGirls from "./pages/education/PUGirls";
import PUBoys from "./pages/education/PUBoys";
import Longterm from "./pages/education/Longterm";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import EventDetails from "./pages/EventDetails";
import NewsDetails from "./pages/NewsDetails";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <AuthProvider>
        <ContentProvider>
          <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/education" element={<Education />} />
              <Route path="/education/kindergarten" element={<Kindergarten />} />
              <Route path="/education/cbse" element={<CBSESchool />} />
              <Route path="/education/icse" element={<ICSESchool />} />
              <Route path="/education/pu-girls" element={<PUGirls />} />
              <Route path="/education/pu-boys" element={<PUBoys />} />
              <Route path="/education/longterm" element={<Longterm />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/news/:id" element={<NewsDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
          </TooltipProvider>
        </ContentProvider>
      </AuthProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
