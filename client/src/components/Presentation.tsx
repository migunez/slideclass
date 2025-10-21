import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlobalBubbles } from '@/components/GlobalBubbles';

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
      {/* Bubbles globales */}
      <GlobalBubbles />
      
      {/* Progress bar más elegante */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-muted/20 z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary via-chart-2 to-chart-3 transition-all duration-700 ease-out rounded-r-full"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Header con información de slide */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="text-sm font-mono text-muted-foreground">
              {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </div>
            <div className="w-24 h-1 bg-muted/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-chart-2 transition-all duration-700 ease-out"
                style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
              />
            </div>
          </div>
          
          <Button
            data-testid="button-close-presentation"
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
          >
            <X className="w-4 h-4 mr-2" />
            Salir
          </Button>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative w-full h-full pt-20 overflow-hidden">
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

      {/* Navegación mejorada */}
      {currentSlide > 0 && (
        <Button
          data-testid="button-prev-slide"
          size="icon"
          variant="ghost"
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full bg-background/90 backdrop-blur-md shadow-xl border border-border/50 hover:bg-muted/50 transition-all duration-300"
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
          className="absolute right-6 top-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full bg-background/90 backdrop-blur-md shadow-xl border border-border/50 hover:bg-muted/50 transition-all duration-300"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      )}

      {/* Indicadores de slides mejorados */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            data-testid={`dot-indicator-${index}`}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-12 h-3 bg-gradient-to-r from-primary to-chart-2 shadow-lg'
                : 'w-3 h-3 bg-muted-foreground/40 hover:bg-muted-foreground/60 hover:scale-110'
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Instrucciones de navegación */}
      <div className="absolute bottom-8 right-8 z-40">
        <div className="text-xs text-muted-foreground/60 font-mono bg-background/80 backdrop-blur-sm px-3 py-2 rounded-lg border border-border/30">
          ← → Navegar • Esc Salir
        </div>
      </div>
    </div>
  );
}
