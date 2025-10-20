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
      setAnimationPhase('countdown');
      
      setTimeout(() => {
        setAnimationPhase('plane');
      }, 2500);
      
      setTimeout(() => {
        setAnimationPhase('buildings');
      }, 4500);
      
      setTimeout(() => {
        setAnimationPhase('content');
        setShowContent(true);
      }, 6500);
    }
  }, [keysPressed, animationPhase]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${gradientBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px)',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/80 to-chart-2/20 backdrop-blur-sm" />

      {/* Countdown Animation - Large 3 */}
      <AnimatePresence>
        {animationPhase === 'countdown' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ 
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1.2, 1.2, 0.3],
              rotate: [-180, 0, 0, 360],
              filter: ['blur(20px)', 'blur(0px)', 'blur(0px)', 'blur(10px)']
            }}
            transition={{ 
              duration: 2.5,
              times: [0, 0.3, 0.7, 1],
              ease: [0.43, 0.13, 0.23, 0.96]
            }}
            className="absolute inset-0 z-50 flex items-center justify-center"
          >
            <motion.div
              animate={{
                textShadow: [
                  '0 0 20px rgba(59, 130, 246, 0.5)',
                  '0 0 40px rgba(59, 130, 246, 0.8), 0 0 80px rgba(147, 51, 234, 0.6)',
                  '0 0 60px rgba(59, 130, 246, 1), 0 0 120px rgba(147, 51, 234, 0.8)',
                  '0 0 20px rgba(59, 130, 246, 0.3)'
                ]
              }}
              transition={{ duration: 2.5, times: [0, 0.3, 0.7, 1] }}
              className="text-[40rem] font-bold bg-gradient-to-br from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent leading-none"
            >
              3
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Airplane Animation */}
      <AnimatePresence>
        {animationPhase === 'plane' && (
          <motion.div
            initial={{ x: '-20%', y: '30%', opacity: 0, scale: 0.8 }}
            animate={{ 
              x: '120%', 
              y: '-10%',
              opacity: [0, 1, 1, 0],
              scale: [0.8, 1, 1, 0.9],
              rotate: [-5, 0, 0, 5]
            }}
            transition={{ 
              duration: 2,
              ease: [0.34, 1.56, 0.64, 1]
            }}
            className="absolute z-40 pointer-events-none"
            style={{ 
              top: '40%',
              filter: 'drop-shadow(0 10px 30px rgba(59, 130, 246, 0.4))'
            }}
          >
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              {/* Airplane body - sleek and realistic */}
              <motion.g
                animate={{
                  y: [-2, 2, -2],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Fuselage */}
                <ellipse cx="100" cy="100" rx="60" ry="15" fill="url(#planeGradient)" />
                <path d="M 40 100 L 30 100 L 35 95 Z" fill="#1e40af" opacity="0.8" />
                
                {/* Wings */}
                <ellipse cx="100" cy="100" rx="80" ry="8" fill="url(#wingGradient)" opacity="0.9" />
                <path d="M 20 100 L 10 110 L 25 105 Z" fill="#3b82f6" opacity="0.7" />
                <path d="M 180 100 L 190 110 L 175 105 Z" fill="#3b82f6" opacity="0.7" />
                
                {/* Cockpit */}
                <ellipse cx="140" cy="100" rx="20" ry="12" fill="url(#cockpitGradient)" />
                <ellipse cx="145" cy="100" rx="10" ry="8" fill="#60a5fa" opacity="0.6" />
                
                {/* Tail */}
                <path d="M 40 100 L 30 90 L 35 100 L 30 110 Z" fill="url(#tailGradient)" />
                
                {/* Engine highlights */}
                <circle cx="80" cy="92" r="8" fill="#1e3a8a" opacity="0.6" />
                <circle cx="80" cy="108" r="8" fill="#1e3a8a" opacity="0.6" />
                <circle cx="82" cy="92" r="4" fill="#3b82f6" opacity="0.8" />
                <circle cx="82" cy="108" r="4" fill="#3b82f6" opacity="0.8" />
                
                {/* Motion blur lines */}
                <motion.line 
                  x1="30" y1="100" x2="0" y2="100" 
                  stroke="#3b82f6" 
                  strokeWidth="2" 
                  opacity="0.3"
                  animate={{ x1: [30, 20, 30], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                <motion.line 
                  x1="30" y1="95" x2="5" y2="95" 
                  stroke="#60a5fa" 
                  strokeWidth="1.5" 
                  opacity="0.2"
                  animate={{ x1: [30, 25, 30], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                />
                <motion.line 
                  x1="30" y1="105" x2="5" y2="105" 
                  stroke="#60a5fa" 
                  strokeWidth="1.5" 
                  opacity="0.2"
                  animate={{ x1: [30, 25, 30], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                />
              </motion.g>
              
              <defs>
                <linearGradient id="planeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e40af" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
                <linearGradient id="wingGradient" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
                </linearGradient>
                <linearGradient id="cockpitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id="tailGradient" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1e40af" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buildings Animation */}
      <AnimatePresence>
        {(animationPhase === 'buildings' || animationPhase === 'content') && (
          <div className="absolute bottom-0 left-0 right-0 z-30 h-96 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: 400, opacity: 0 }}
                animate={{ 
                  y: 0, 
                  opacity: [0, 0.8, 0.9],
                }}
                transition={{ 
                  duration: 1.5,
                  delay: i * 0.08,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                className="absolute bottom-0"
                style={{ 
                  left: `${i * 8.5}%`,
                  width: `${60 + (i % 3) * 30}px`,
                  height: `${150 + (i % 4) * 80}px`,
                  filter: 'drop-shadow(0 -5px 20px rgba(59, 130, 246, 0.2))'
                }}
              >
                <svg width="100%" height="100%" viewBox="0 0 100 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={`buildingGrad${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={i % 2 === 0 ? "#1e3a8a" : "#1e40af"} stopOpacity="0.9" />
                      <stop offset="100%" stopColor={i % 2 === 0 ? "#1e40af" : "#3b82f6"} stopOpacity="0.7" />
                    </linearGradient>
                  </defs>
                  
                  {/* Building body */}
                  <rect x="5" y="0" width="90" height="200" fill={`url(#buildingGrad${i})`} />
                  
                  {/* Windows */}
                  {[...Array(Math.floor((200 - 20) / 25))].map((_, row) => (
                    [...Array(3)].map((_, col) => (
                      <motion.rect
                        key={`${row}-${col}`}
                        x={15 + col * 25}
                        y={15 + row * 25}
                        width="15"
                        height="18"
                        fill="#60a5fa"
                        opacity="0.4"
                        animate={{
                          opacity: [0.4, 0.8, 0.4]
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          delay: Math.random() * 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    ))
                  ))}
                  
                  {/* Roof detail */}
                  {i % 3 === 0 && (
                    <>
                      <rect x="30" y="-10" width="40" height="15" fill="#1e40af" opacity="0.8" />
                      <motion.circle
                        cx="50"
                        cy="-5"
                        r="3"
                        fill="#ef4444"
                        animate={{
                          opacity: [0.6, 1, 0.6]
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    </>
                  )}
                </svg>
              </motion.div>
            ))}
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
                className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight uppercase tracking-wide"
              >
                Segmentación de Mercados
                <br />
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  y Comportamiento del Consumidor
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="font-mono text-base md:text-lg text-muted-foreground uppercase tracking-widest max-w-2xl mx-auto"
              >
                Análisis Estratégico de Mercados Industriales y Factores de Decisión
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
                  className="group relative px-12 py-7 text-lg font-semibold rounded-full bg-gradient-to-r from-primary to-chart-3 text-primary-foreground shadow-2xl hover:shadow-chart-2/50 transition-all duration-500 hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-2 inline-block group-hover:translate-x-1 transition-transform" />
                  Iniciar Presentación
                </Button>
                
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="text-sm text-muted-foreground"
                >
                  Usa las flechas del teclado o desliza para navegar
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {!showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground/50 font-mono"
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
