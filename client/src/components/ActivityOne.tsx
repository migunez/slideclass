import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Send, Users, Eye, EyeOff } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  timestamp: number;
}

export default function ActivityOne() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isBlurred, setIsBlurred] = useState(true);
  const [keySequence, setKeySequence] = useState('');

  // Escuchar teclas para la secuencia 1+0
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const newSequence = keySequence + event.key;
      
      if (newSequence.includes('10')) {
        setIsBlurred(false);
        setKeySequence('');
      } else if (newSequence.length > 2) {
        setKeySequence(event.key);
      } else {
        setKeySequence(newSequence);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [keySequence]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText.trim(),
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, newMessage]);
      setInputText('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Actividad Interactiva: Segmentación Psicográfica
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Analiza el producto y comparte tus ideas sobre su segmentación psicográfica
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Producto con blur */}
          <div className="flex flex-col items-center space-y-6">
            <Card className="p-8 bg-gradient-to-br from-background to-muted/10">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-red-500 to-red-700 rounded-3xl flex items-center justify-center shadow-2xl mx-auto">
                  <div className={`text-center text-white transition-all duration-500 ${isBlurred ? 'filter blur-sm' : ''}`}>
                    <div className="text-6xl font-bold mb-4">Coca-Cola</div>
                    <div className="text-2xl">Classic</div>
                    <div className="mt-4 w-32 h-32 bg-white/20 rounded-full mx-auto flex items-center justify-center">
                      <div className="text-4xl">🥤</div>
                    </div>
                  </div>
                  {isBlurred && (
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-md rounded-3xl flex items-center justify-center">
                      <div className="text-white text-center">
                        <EyeOff className="w-12 h-12 mx-auto mb-4" />
                        <div className="text-2xl font-bold mb-2">¿Qué producto es?</div>
                        <div className="text-sm opacity-75">Presiona 1+0 para revelar</div>
                      </div>
                    </div>
                  )}
                  {!isBlurred && (
                    <div className="absolute top-4 right-4">
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        Revelado
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                {isBlurred ? 'Presiona las teclas 1 + 0 para revelar el producto' : 'Producto revelado: Coca-Cola Classic'}
              </p>
              <p className="text-xs text-muted-foreground">
                Ahora comparte tus ideas sobre la segmentación psicográfica
              </p>
            </div>
          </div>

          {/* Panel de participación */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Comparte tus Ideas</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    ¿Qué segmento psicográfico crees que representa este producto?
                  </label>
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ejemplo: Personas jóvenes, sociables, que valoran la tradición y los momentos compartidos..."
                    className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground resize-none"
                    rows={4}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Enviar Idea
                </button>
              </form>
            </Card>

            {/* Mensajes en tiempo real */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Ideas Compartidas</h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {messages.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    Sé el primero en compartir una idea sobre la segmentación psicográfica
                  </p>
                ) : (
                  messages.map((message) => (
                    <div key={message.id} className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-foreground">{message.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>

        {/* Guía de segmentación psicográfica */}
        <Card className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-chart-2/10">
          <h3 className="text-xl font-bold text-foreground mb-4">Guía: Variables Psicográficas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Estilo de Vida</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Activo vs Sedentario</li>
                <li>• Social vs Introvertido</li>
                <li>• Tradicional vs Moderno</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Valores</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Familia y tradición</li>
                <li>• Éxito y logros</li>
                <li>• Diversión y placer</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Personalidad</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Extrovertido vs Introvertido</li>
                <li>• Aventurero vs Conservador</li>
                <li>• Líder vs Seguidor</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}