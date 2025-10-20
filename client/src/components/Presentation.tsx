import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Slide {
  id: number;
  content: React.ReactNode;
}

interface PresentationProps {
  slides: Slide[];
  onClose: () => void;
}

export default function Presentation({ slides, onClose }: PresentationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setDirection(index > currentSlide ? 'next' : 'prev');
      setCurrentSlide(index);
    }
  }, [currentSlide, slides.length]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection('next');
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, slides.length]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection('prev');
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Home') {
        goToSlide(0);
      } else if (e.key === 'End') {
        goToSlide(slides.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, onClose, goToSlide, slides.length]);

  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const deltaX = endX - startX;
      const deltaY = endY - startY;

      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX > 0) {
          prevSlide();
        } else {
          nextSlide();
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [nextSlide, prevSlide]);

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-border z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary via-chart-2 to-chart-3 transition-all duration-700 ease-out"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      <Button
        data-testid="button-close-presentation"
        size="icon"
        variant="ghost"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 text-foreground/70"
      >
        <X className="w-5 h-5" />
      </Button>

      <div className="relative w-full h-full overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            data-testid={`slide-${index}`}
            className="absolute inset-0 w-full h-full transition-all duration-700 ease-in-out"
            style={{
              transform: `translateX(${(index - currentSlide) * 100}%)`,
              opacity: index === currentSlide ? 1 : 0,
              pointerEvents: index === currentSlide ? 'auto' : 'none',
            }}
          >
            {index === currentSlide && (
              <div key={`content-${currentSlide}-${direction}`} className="w-full h-full">
                {slide.content}
              </div>
            )}
          </div>
        ))}
      </div>

      {currentSlide > 0 && (
        <Button
          data-testid="button-prev-slide"
          size="icon"
          variant="ghost"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm shadow-lg border border-border"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
      )}

      {currentSlide < slides.length - 1 && (
        <Button
          data-testid="button-next-slide"
          size="icon"
          variant="ghost"
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm shadow-lg border border-border"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      )}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            data-testid={`dot-indicator-${index}`}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-10 h-3 bg-gradient-to-r from-primary to-chart-2'
                : 'w-3 h-3 bg-border hover-elevate'
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
