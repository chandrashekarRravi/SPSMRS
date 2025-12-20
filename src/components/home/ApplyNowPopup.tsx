import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const ApplyNowPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();

  useEffect(() => {
    // Show popup after a short delay when page loads
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('hasSeenApplyPopup');
      if (!hasSeenPopup) {
        setIsOpen(true);
        sessionStorage.setItem('hasSeenApplyPopup', 'true');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleApplyNow = () => {
    setIsOpen(false);
    navigate('/contact');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-primary/20">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
            <GraduationCap className="w-8 h-8 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center">
            {t('applyNowTitle')}
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground pt-2">
            {t('applyNowDescription')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-3 mt-4">
          <Button 
            onClick={handleApplyNow}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
          >
            {t('applyNow')}
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setIsOpen(false)}
            className="w-full"
          >
            {t('maybeLater')}
          </Button>
        </div>
        
        <p className="text-xs text-center text-muted-foreground mt-2">
          {t('limitedSeats')}
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default ApplyNowPopup;
