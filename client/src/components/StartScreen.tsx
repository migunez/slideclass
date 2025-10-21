import { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import heroImage from '@assets/generated_images/Corporate_business_handshake_hero_7ff9a340.png';
import gradientBg from '@assets/generated_images/Elegant_gradient_presentation_backdrop_c59c0bf0.png';

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  const [keysPressed, setKeysPressed] = useState<Set<string>>(new Set());
  const [animationPhase, setAnimationPhase] = useState<'hidden' | 'countdown' | 'plane' | 'buildings' | 'content'>('hidden');
  const [showContent, setShowContent] = useState(false);
  const [hideInstructions, setHideInstructions] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeysPressed(prev => new Set(prev).add(e.key));
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      setKeysPressed(prev => {
        const newSet = new Set(prev);
        newSet.delete(e.key);
        return newSet;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (keysPressed.has('6') && keysPressed.has('7') && animationPhase === 'hidden') {
      setHideInstructions(true);
      setAnimationPhase('countdown');
      
      setTimeout(() => {
        setAnimationPhase('buildings');
      }, 3000);
      
      setTimeout(() => {
        setAnimationPhase('content');
        setShowContent(true);
      }, 5500);
    }
  }, [keysPressed, animationPhase]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      {/* Fondo minimalista con gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/5 to-background" />
      
      {/* Patrón geométrico sutil */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary)) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, hsl(var(--chart-2)) 0%, transparent 50%)`,
        }} />
      </div>

      {/* Countdown Animation - 3D Number 3 */}
      <AnimatePresence>
        {animationPhase === 'countdown' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-50 flex items-center justify-center"
            style={{
              perspective: '1200px',
              perspectiveOrigin: '50% 50%'
            }}
          >
            <motion.div
              initial={{ 
                scale: 0.3,
                rotateX: -90,
                rotateY: 45,
                z: -500,
                opacity: 0
              }}
              animate={{ 
                scale: [0.3, 1.1, 1.05, 0.95, 0],
                rotateX: [-90, 5, 0, -5, 90],
                rotateY: [45, -10, 0, 10, -45],
                z: [-500, 50, 0, -20, -800],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{ 
                duration: 3,
                times: [0, 0.3, 0.5, 0.7, 1],
                ease: [0.34, 1.56, 0.64, 1]
              }}
              style={{
                transformStyle: 'preserve-3d',
              }}
              className="relative"
            >
              {/* 3D Number 3 with multiple layers for depth */}
              <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
                {/* Back layers for 3D depth */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={`depth-${i}`}
                    className="absolute inset-0 text-[35rem] font-black leading-none select-none"
                    style={{
                      transform: `translateZ(${-i * 8}px)`,
                      color: `rgba(59, 130, 246, ${0.15 - i * 0.015})`,
                      textShadow: '0 0 40px rgba(59, 130, 246, 0.3)',
                    }}
                  >
                    3
                  </motion.div>
                ))}
                
                {/* Main front face with gradient */}
                <motion.div
                  animate={{
                    textShadow: [
                      '0 0 30px rgba(59, 130, 246, 0.6), 0 0 60px rgba(147, 51, 234, 0.4)',
                      '0 0 50px rgba(59, 130, 246, 0.9), 0 0 100px rgba(147, 51, 234, 0.7), 0 0 150px rgba(236, 72, 153, 0.5)',
                      '0 0 40px rgba(59, 130, 246, 0.8), 0 0 80px rgba(147, 51, 234, 0.6)',
                    ]
                  }}
                  transition={{ 
                    duration: 3,
                    times: [0, 0.5, 1],
                    repeat: 0
                  }}
                  className="relative text-[35rem] font-black bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-none select-none"
                  style={{
                    transform: 'translateZ(0px)',
                    WebkitTextStroke: '2px rgba(59, 130, 246, 0.3)',
                  }}
                >
                  3
                </motion.div>
                
                {/* Glossy highlight overlay */}
                <motion.div
                  animate={{
                    opacity: [0, 0.6, 0.8, 0.6, 0],
                    x: [-100, 0, 100]
                  }}
                  transition={{ 
                    duration: 3,
                    times: [0, 0.3, 0.5, 0.7, 1]
                  }}
                  className="absolute inset-0 text-[35rem] font-black leading-none select-none pointer-events-none"
                  style={{
                    transform: 'translateZ(5px)',
                    background: 'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  3
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Optimized Buildings Animation - Reduced complexity */}
      <AnimatePresence>
        {(animationPhase === 'buildings' || animationPhase === 'content') && (
          <div className="absolute bottom-0 left-0 right-0 z-30 h-[280px] pointer-events-none overflow-hidden">
            {[...Array(12)].map((_, i) => {
              const buildingTypes = [
                { width: 70, height: 180, windows: 3 },
                { width: 85, height: 220, windows: 4 },
                { width: 60, height: 140, windows: 2 },
                { width: 95, height: 260, windows: 4 },
              ];
              const building = buildingTypes[i % buildingTypes.length];
              const hasAntenna = i % 5 === 0;
              
              return (
                <motion.div
                  key={i}
                  initial={{ y: 400, opacity: 0 }}
                  animate={{ 
                    y: 0, 
                    opacity: 1,
                  }}
                  transition={{ 
                    duration: 1.2,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="absolute bottom-0 will-change-transform"
                  style={{ 
                    left: `${i * 8.5}%`,
                    width: `${building.width}px`,
                    height: `${building.height}px`,
                  }}
                >
                  {/* Simplified building using CSS instead of complex SVG */}
                  <div 
                    className="w-full h-full relative"
                    style={{
                      background: `linear-gradient(to right, #0f172a 0%, ${i % 3 === 0 ? '#1e3a8a' : i % 3 === 1 ? '#1e40af' : '#1e293b'} 50%, #0f172a 100%)`,
                      boxShadow: 'inset 2px 0 4px rgba(59, 130, 246, 0.1), inset -2px 0 4px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    {/* Simplified windows grid */}
                    <div className="absolute inset-0 p-3">
                      <div className="grid gap-2 h-full" style={{ gridTemplateColumns: `repeat(${building.windows}, 1fr)`, gridTemplateRows: `repeat(${Math.floor(building.height / 25)}, 1fr)` }}>
                        {[...Array(building.windows * Math.floor(building.height / 25))].map((_, windowIndex) => {
                          const isLit = Math.random() > 0.4;
                          return (
                            <div
                              key={windowIndex}
                              className={`rounded-sm transition-opacity duration-1000 ${
                                isLit 
                                  ? 'bg-blue-400/80 shadow-sm shadow-blue-400/50' 
                                  : 'bg-slate-800/60'
                              }`}
                              style={{
                                animation: isLit ? `windowFlicker ${3 + Math.random() * 2}s ease-in-out infinite` : 'none',
                                animationDelay: `${Math.random() * 2}s`
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                    
                    {/* Simplified antenna */}
                    {hasAntenna && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                        <div className="w-1 h-8 bg-blue-600/80" />
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ marginTop: '-2px', marginLeft: '-2px' }} />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <AnimatePresence>
          {showContent && (
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 1.2,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              className="space-y-8"
            >
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[0.9] tracking-tight"
              >
                <span className="block">Segmentación</span>
                <span className="block">de Mercados</span>
                <span className="block text-4xl md:text-5xl lg:text-6xl font-light text-muted-foreground mt-4">
                  y Comportamiento del Consumidor
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
              >
                Análisis estratégico de variables de segmentación en mercados industriales 
                y factores sociales que influyen en las decisiones de compra
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="pt-8 space-y-4"
              >
                <Button
                  data-testid="button-start-presentation"
                  size="lg"
                  onClick={onStart}
                  className="group relative px-16 py-6 text-lg font-medium rounded-2xl bg-primary text-primary-foreground shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:scale-[1.02] border border-primary/20"
                >
                  <Play className="w-5 h-5 mr-3 inline-block group-hover:translate-x-1 transition-transform duration-300" />
                  Iniciar Presentación
                </Button>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="text-sm text-muted-foreground/70 font-mono"
                >
                  ← → Navegar • Esc Salir • Desliza para cambiar slides
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {!showContent && !hideInstructions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-sm text-muted-foreground/40 font-mono bg-background/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-border/30"
          >
            Presiona 6 + 7 para comenzar...
          </motion.div>
        )}

        <AnimatePresence>
          {showContent && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono uppercase tracking-wider">
                <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
                Presentación Interactiva
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
