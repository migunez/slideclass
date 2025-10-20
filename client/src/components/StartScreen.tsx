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


      {/* Professional Buildings Animation */}
      <AnimatePresence>
        {(animationPhase === 'buildings' || animationPhase === 'content') && (
          <div className="absolute bottom-0 left-0 right-0 z-30 h-[320px] pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => {
              const buildingTypes = [
                { width: 80, height: 200, windows: 4 },
                { width: 95, height: 250, windows: 5 },
                { width: 70, height: 160, windows: 3 },
                { width: 110, height: 280, windows: 6 },
                { width: 85, height: 220, windows: 4 },
              ];
              const building = buildingTypes[i % buildingTypes.length];
              const hasAntenna = i % 4 === 0;
              const hasHelipad = i % 5 === 0;
              
              return (
                <motion.div
                  key={i}
                  initial={{ y: 500, opacity: 0 }}
                  animate={{ 
                    y: 0, 
                    opacity: [0, 0.95, 1],
                  }}
                  transition={{ 
                    duration: 1.8,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="absolute bottom-0"
                  style={{ 
                    left: `${i * 5.3}%`,
                    width: `${building.width}px`,
                    height: `${building.height}px`,
                    filter: 'drop-shadow(0 -8px 25px rgba(59, 130, 246, 0.25))'
                  }}
                >
                  <svg width="100%" height="100%" viewBox="0 0 120 500" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`buildingGrad${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0f172a" stopOpacity="0.95" />
                        <stop offset="50%" stopColor={i % 3 === 0 ? "#1e3a8a" : i % 3 === 1 ? "#1e40af" : "#1e293b"} stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id={`buildingShadow${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#1e40af" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6" />
                      </linearGradient>
                      <linearGradient id={`windowGlow${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>
                    
                    {/* Building main structure */}
                    <rect x="0" y="0" width="120" height="500" fill={`url(#buildingGrad${i})`} />
                    
                    {/* Side shadow for depth */}
                    <rect x="0" y="0" width="8" height="500" fill="#000" opacity="0.3" />
                    <rect x="112" y="0" width="8" height="500" fill={`url(#buildingShadow${i})`} opacity="0.4" />
                    
                    {/* Building edge highlights */}
                    <rect x="2" y="0" width="2" height="500" fill="#3b82f6" opacity="0.15" />
                    <rect x="116" y="0" width="2" height="500" fill="#1e40af" opacity="0.2" />
                    
                    {/* Windows grid - more realistic */}
                    {[...Array(Math.floor(500 / 35))].map((_, row) => (
                      [...Array(building.windows)].map((_, col) => {
                        const windowX = 15 + col * (90 / building.windows);
                        const windowY = 20 + row * 35;
                        const isLit = Math.random() > 0.3;
                        
                        return (
                          <g key={`${row}-${col}`}>
                            {/* Window frame */}
                            <rect
                              x={windowX}
                              y={windowY}
                              width={90 / building.windows - 8}
                              height="25"
                              fill="#0a0f1a"
                              opacity="0.8"
                            />
                            {/* Window panes with realistic lighting */}
                            <motion.rect
                              x={windowX + 1}
                              y={windowY + 1}
                              width={(90 / building.windows - 8) / 2 - 2}
                              height="23"
                              fill={isLit ? `url(#windowGlow${i})` : "#1e3a8a"}
                              opacity={isLit ? 0.8 : 0.3}
                              animate={isLit ? {
                                opacity: [0.7, 0.95, 0.7]
                              } : {}}
                              transition={{
                                duration: 3 + Math.random() * 3,
                                delay: Math.random() * 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                            <motion.rect
                              x={windowX + (90 / building.windows - 8) / 2 + 1}
                              y={windowY + 1}
                              width={(90 / building.windows - 8) / 2 - 2}
                              height="23"
                              fill={isLit ? `url(#windowGlow${i})` : "#1e3a8a"}
                              opacity={isLit ? 0.8 : 0.3}
                              animate={isLit ? {
                                opacity: [0.8, 0.95, 0.8]
                              } : {}}
                              transition={{
                                duration: 2.5 + Math.random() * 3,
                                delay: Math.random() * 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                            {/* Window reflection */}
                            <rect
                              x={windowX + 1}
                              y={windowY + 1}
                              width={(90 / building.windows - 8) - 2}
                              height="8"
                              fill="#60a5fa"
                              opacity="0.15"
                            />
                          </g>
                        );
                      })
                    ))}
                    
                    {/* Roof details */}
                    {hasHelipad && (
                      <g>
                        <rect x="25" y="-15" width="70" height="20" fill="#1e3a8a" opacity="0.9" />
                        <circle cx="60" cy="-5" r="18" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
                        <circle cx="60" cy="-5" r="12" stroke="#3b82f6" strokeWidth="1.5" fill="none" opacity="0.5" />
                        <text x="60" y="0" fontSize="14" fill="#60a5fa" textAnchor="middle" opacity="0.7" fontWeight="bold">H</text>
                      </g>
                    )}
                    
                    {hasAntenna && !hasHelipad && (
                      <g>
                        <rect x="55" y="-40" width="4" height="45" fill="#1e40af" opacity="0.8" />
                        <rect x="53" y="-42" width="8" height="4" fill="#3b82f6" opacity="0.7" />
                        <motion.circle
                          cx="57"
                          cy="-44"
                          r="3"
                          fill="#ef4444"
                          animate={{
                            opacity: [0.7, 1, 0.7],
                            scale: [1, 1.2, 1]
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                        {/* Signal waves */}
                        <motion.circle
                          cx="57"
                          cy="-44"
                          r="6"
                          stroke="#ef4444"
                          strokeWidth="1"
                          fill="none"
                          animate={{
                            opacity: [0, 0.5, 0],
                            r: [4, 12, 20]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                        />
                      </g>
                    )}
                  </svg>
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

        {!showContent && !hideInstructions && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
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
