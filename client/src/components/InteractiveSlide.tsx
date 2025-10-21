import { useState, useEffect } from 'react';
import { Eye, EyeOff, QrCode } from 'lucide-react';
import Slide from './Slide';
import { Card } from '@/components/ui/card';
import QRCode from 'qrcode';

const SlideNumber = ({ number }: { number: number }) => (
  <div className="absolute top-8 right-8 z-50">
    <div className="bg-background/90 backdrop-blur-md border border-border/50 rounded-2xl px-4 py-2 shadow-lg">
      <span className="text-sm font-mono text-muted-foreground font-medium">
        {number.toString().padStart(2, '0')}
      </span>
    </div>
  </div>
);

export default function InteractiveSlide() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  // Generar QR code funcional como el del último slide
  useEffect(() => {
    const generateQR = async () => {
      try {
        const url = `${window.location.origin}/activ1`;
        const qrDataUrl = await QRCode.toDataURL(url, {
          width: 256,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        setQrCodeUrl(qrDataUrl);
      } catch (error) {
        console.error('Error generando QR:', error);
      }
    };
    generateQR();
  }, []);

  const handleRevealClick = () => {
    setIsRevealed(true);
  };

  return (
    <Slide>
      <div className="h-full flex flex-col justify-center space-y-8 px-8">
        <SlideNumber number={25} />
        
        <div className="text-center space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Actividad Interactiva: Segmentación Psicográfica
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Analiza el producto y descubre su segmentación psicográfica
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Producto con blur */}
          <div className="flex flex-col items-center space-y-6">
            <div className="relative">
              <div 
                className="w-80 h-80 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={handleRevealClick}
              >
                <div className={`text-center text-white transition-all duration-500 ${isRevealed ? '' : 'filter blur-sm'}`}>
                  <div className="text-6xl font-bold mb-4">Coca-Cola</div>
                  <div className="text-2xl mb-4">Classic</div>
                  <div className="w-32 h-32 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                    <div className="text-4xl">🥤</div>
                  </div>
                </div>
                
                {!isRevealed && (
                  <div className="absolute inset-0 bg-black/30 backdrop-blur-md rounded-3xl flex items-center justify-center transition-opacity duration-500">
                    <div className="text-white text-center">
                      <EyeOff className="w-12 h-12 mx-auto mb-4" />
                      <div className="text-2xl font-bold mb-2">¿Qué producto es?</div>
                      <div className="text-sm opacity-75">Haz click para revelar</div>
                    </div>
                  </div>
                )}
                
                {isRevealed && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Revelado
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="text-center space-y-2">
              <div className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isRevealed 
                  ? 'bg-green-100 text-green-800 border border-green-200' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {isRevealed ? '✅ Producto revelado: Coca-Cola Classic' : '🔒 Haz click para revelar'}
              </div>
            </div>
          </div>

          {/* QR Code y participación */}
          <div className="flex flex-col items-center space-y-8">
            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <QrCode className="w-6 h-6 text-primary" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Actividad Interactiva</span>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground">¡Participa Ahora!</h3>
              <p className="text-muted-foreground">
                Escanea el código QR y comparte tus ideas sobre la segmentación psicográfica
              </p>
            </div>

            {/* QR Code funcional */}
            <Card className="p-6 bg-gradient-to-br from-primary/5 via-background to-chart-2/5 border-primary/20 shadow-xl">
              <div className="text-center space-y-4">
                {qrCodeUrl ? (
                  <img 
                    src={qrCodeUrl} 
                    alt="QR Code para participar" 
                    className="w-48 h-48 mx-auto rounded-lg"
                  />
                ) : (
                  <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center mx-auto">
                    <div className="text-center text-muted-foreground">
                      <QrCode className="w-12 h-12 mx-auto mb-2" />
                      <div className="text-sm font-medium">Generando QR...</div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <p className="text-sm font-mono text-muted-foreground">
                    {typeof window !== 'undefined' ? `${window.location.origin}/activ1` : '/activ1'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Analiza • Piensa • Comparte
                  </p>
                </div>
              </div>
            </Card>

            {/* Indicadores de participación */}
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              <div className="text-center p-3 bg-chart-1/10 rounded-lg border border-chart-1/20">
                <div className="text-2xl mb-1">🎯</div>
                <div className="text-xs font-medium text-foreground">Analiza</div>
              </div>
              <div className="text-center p-3 bg-chart-2/10 rounded-lg border border-chart-2/20">
                <div className="text-2xl mb-1">💭</div>
                <div className="text-xs font-medium text-foreground">Piensa</div>
              </div>
              <div className="text-center p-3 bg-chart-3/10 rounded-lg border border-chart-3/20">
                <div className="text-2xl mb-1">📝</div>
                <div className="text-xs font-medium text-foreground">Comparte</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}