import { useState, useEffect } from 'react';

interface WordBubble {
  id: string;
  text: string;
  x: number;
  y: number;
  timestamp: number;
}

export const GlobalBubbles = () => {
  const [bubbles, setBubbles] = useState<WordBubble[]>([]);

  // Función para generar posición aleatoria que no colisione
  const generateSafePosition = (existingBubbles: WordBubble[]) => {
    const maxAttempts = 50;
    let attempts = 0;
    
    while (attempts < maxAttempts) {
      const x = Math.random() * 70 + 10; // 10% a 80% del ancho
      const y = Math.random() * 60 + 20; // 20% a 80% de la altura
      
      // Verificar si la posición está libre (mínimo 150px de distancia)
      const isSafe = existingBubbles.every(bubble => {
        const distance = Math.sqrt(
          Math.pow((x - bubble.x) * window.innerWidth / 100, 2) + 
          Math.pow((y - bubble.y) * window.innerHeight / 100, 2)
        );
        return distance > 150;
      });
      
      if (isSafe) {
        return { x, y };
      }
      attempts++;
    }
    
    // Si no encuentra posición segura, usar una aleatoria
    return {
      x: Math.random() * 70 + 10,
      y: Math.random() * 60 + 20
    };
  };

  // Obtener palabras del servidor
  useEffect(() => {
    const fetchWords = async () => {
      try {
        const response = await fetch('/api/words');
        const data = await response.json();
        
        // Convertir palabras del servidor a bubbles
        const serverBubbles = data.words.map((word: any) => {
          const existingBubble = bubbles.find(b => b.id === word.id);
          if (existingBubble) {
            return existingBubble;
          }
          
          const position = generateSafePosition(bubbles);
          return {
            id: word.id,
            text: word.text,
            x: position.x,
            y: position.y,
            timestamp: word.timestamp
          };
        });
        
        setBubbles(serverBubbles);
      } catch (error) {
        console.error('Error obteniendo palabras:', error);
      }
    };

    // Obtener palabras cada 2 segundos
    const interval = setInterval(fetchWords, 2000);
    fetchWords(); // Llamada inicial

    return () => clearInterval(interval);
  }, []);

  // Limpiar bubbles después de 10 segundos
  useEffect(() => {
    const cleanup = setInterval(() => {
      const now = Date.now();
      setBubbles(prev => prev.filter(bubble => now - bubble.timestamp < 10000));
    }, 1000);

    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-30">
      {bubbles.map(bubble => {
        const age = Date.now() - bubble.timestamp;
        const opacity = Math.max(0, 1 - (age / 10000)); // Desvanecimiento gradual
        
        return (
          <div
            key={bubble.id}
            className="absolute animate-bounce"
            style={{
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              opacity,
              transform: 'translate(-50%, -50%)',
              animation: `fadeInScale 0.5s ease-out, fadeOut 1s ease-in 9s forwards`
            }}
          >
            <div className="bg-gradient-to-r from-primary/20 to-chart-2/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 shadow-lg">
              <span className="text-sm font-medium text-foreground whitespace-nowrap">
                {bubble.text}
              </span>
            </div>
          </div>
        );
      })}

      {/* Estilos CSS para animaciones */}
      <style>{`
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};