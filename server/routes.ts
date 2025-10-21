import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

// Store para las palabras en memoria (en producción usar base de datos)
const words: Array<{ id: string; text: string; timestamp: number }> = [];

export async function registerRoutes(app: Express): Promise<Server> {
  // Endpoint para recibir palabras
  app.post("/api/words", (req, res) => {
    const { text } = req.body;
    
    if (!text || typeof text !== 'string' || text.length < 4 || text.length > 15) {
      return res.status(400).json({ error: "Texto inválido. Debe tener entre 4 y 15 caracteres." });
    }
    
    const cleanText = text.trim();
    
    // Verificar si es la palabra especial "marketing"
    if (cleanText.toLowerCase() === 'marketing') {
      return res.json({ 
        success: true, 
        special: true, 
        message: "¡Felicidades! Has acertado la palabra clave." 
      });
    }
    
    const word = {
      id: Date.now().toString(),
      text: cleanText,
      timestamp: Date.now()
    };
    
    words.push(word);
    
    // Limpiar palabras viejas (más de 30 segundos)
    const cutoff = Date.now() - 30000;
    const index = words.findIndex(w => w.timestamp < cutoff);
    if (index !== -1) {
      words.splice(0, index);
    }
    
    res.json({ success: true, word });
  });

  // Endpoint para obtener palabras recientes
  app.get("/api/words", (req, res) => {
    const recentWords = words.filter(w => Date.now() - w.timestamp < 15000);
    res.json({ words: recentWords });
  });

  // Página de actividad interactiva 1
  app.get("/activ1", (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <title>Actividad Interactiva: Segmentación Psicográfica</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <style>
          :root {
            --primary: 222.2 84% 4.9%;
            --primary-foreground: 210 40% 98%;
            --background: 0 0% 100%;
            --foreground: 222.2 84% 4.9%;
            --muted: 210 40% 96%;
            --muted-foreground: 215.4 16.3% 46.9%;
            --border: 214.3 31.8% 91.4%;
            --chart-1: 12 76% 61%;
            --chart-2: 173 58% 39%;
            --chart-3: 197 37% 24%;
            --chart-4: 43 74% 66%;
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body { 
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%);
            min-height: 100vh;
            color: hsl(var(--foreground));
            padding: 20px;
          }
          
          .container {
            max-width: 1200px;
            margin: 0 auto;
          }
          
          .header {
            text-align: center;
            margin-bottom: 40px;
          }
          
          .title {
            font-family: 'Playfair Display', serif;
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 16px;
            color: hsl(var(--foreground));
          }
          
          .subtitle {
            font-size: 1.2rem;
            color: hsl(var(--muted-foreground));
            max-width: 600px;
            margin: 0 auto;
          }
          
          .main-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            margin-bottom: 40px;
          }
          
          @media (max-width: 768px) {
            .main-grid {
              grid-template-columns: 1fr;
            }
          }
          
          .card {
            background: hsl(var(--background));
            border: 1px solid hsl(var(--border));
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          }
          
          .product-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
          }
          
          .product {
            width: 300px;
            height: 300px;
            background: linear-gradient(135deg, #dc2626, #b91c1c);
            border-radius: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            transition: all 0.5s ease;
          }
          
          .product-content {
            text-align: center;
            color: white;
            transition: filter 0.5s ease;
          }
          
          .product-content.blurred {
            filter: blur(8px);
          }
          
          .product-title {
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 8px;
          }
          
          .product-subtitle {
            font-size: 1.5rem;
            margin-bottom: 16px;
          }
          
          .product-icon {
            width: 80px;
            height: 80px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto;
            font-size: 2rem;
          }
          
          .blur-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(12px);
            border-radius: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-align: center;
            transition: opacity 0.5s ease;
          }
          
          .blur-overlay.hidden {
            opacity: 0;
            pointer-events: none;
          }
          
          .reveal-text {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 8px;
          }
          
          .reveal-hint {
            font-size: 0.9rem;
            opacity: 0.8;
          }
          
          .status {
            text-align: center;
            padding: 12px 24px;
            border-radius: 12px;
            font-weight: 500;
          }
          
          .status.hidden {
            background: hsl(var(--muted));
            color: hsl(var(--muted-foreground));
          }
          
          .status.revealed {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
          }
          
          .form-section {
            margin-bottom: 24px;
          }
          
          .form-title {
            font-size: 1.5rem;
            font-weight: bold;
            margin-bottom: 16px;
            display: flex;
            align-items: center;
            gap: 12px;
          }
          
          .form-label {
            display: block;
            font-weight: 500;
            margin-bottom: 8px;
          }
          
          textarea {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid hsl(var(--border));
            border-radius: 8px;
            background: hsl(var(--background));
            color: hsl(var(--foreground));
            font-family: inherit;
            resize: vertical;
            min-height: 100px;
          }
          
          textarea:focus {
            outline: none;
            border-color: hsl(var(--chart-1));
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
          }
          
          button {
            width: 100%;
            padding: 12px 24px;
            background: linear-gradient(135deg, hsl(var(--chart-1)), hsl(var(--chart-4)));
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }
          
          button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          }
          
          button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
          }
          
          .messages-section {
            margin-top: 24px;
          }
          
          .messages-title {
            font-size: 1.2rem;
            font-weight: bold;
            margin-bottom: 16px;
          }
          
          .messages-container {
            max-height: 300px;
            overflow-y: auto;
            space-y: 12px;
          }
          
          .message {
            background: hsl(var(--muted));
            padding: 12px 16px;
            border-radius: 8px;
            margin-bottom: 12px;
          }
          
          .message-text {
            color: hsl(var(--foreground));
            margin-bottom: 4px;
          }
          
          .message-time {
            font-size: 0.75rem;
            color: hsl(var(--muted-foreground));
          }
          
          .empty-state {
            text-align: center;
            color: hsl(var(--muted-foreground));
            padding: 40px 20px;
          }
          
          .guide {
            background: linear-gradient(135deg, hsl(var(--chart-1) / 0.1), hsl(var(--chart-2) / 0.1));
            border: 1px solid hsl(var(--border));
            border-radius: 16px;
            padding: 24px;
          }
          
          .guide-title {
            font-size: 1.3rem;
            font-weight: bold;
            margin-bottom: 16px;
          }
          
          .guide-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
          }
          
          .guide-section h4 {
            font-weight: 600;
            margin-bottom: 8px;
          }
          
          .guide-section ul {
            list-style: none;
            padding: 0;
          }
          
          .guide-section li {
            font-size: 0.9rem;
            color: hsl(var(--muted-foreground));
            margin-bottom: 4px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 class="title">Actividad Interactiva: Segmentación Psicográfica</h1>
            <p class="subtitle">Analiza el producto y comparte tus ideas sobre su segmentación psicográfica</p>
          </div>

          <div class="main-grid">
            <div class="product-container">
              <div class="card">
                <div class="product" id="product">
                  <div class="product-content" id="productContent">
                    <div class="product-title">Coca-Cola</div>
                    <div class="product-subtitle">Classic</div>
                    <div class="product-icon">🥤</div>
                  </div>
                  <div class="blur-overlay" id="blurOverlay">
                    <div>
                      <div class="reveal-text">¿Qué producto es?</div>
                      <div class="reveal-hint">Presiona 1 + 0 para revelar</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="status hidden" id="status">
                Presiona las teclas 1 + 0 para revelar el producto
              </div>
            </div>

            <div class="card">
              <div class="form-section">
                <div class="form-title">
                  <span>👥</span>
                  <span>Comparte tus Ideas</span>
                </div>
                
                <form id="ideaForm">
                  <label class="form-label">
                    ¿Qué segmento psicográfico crees que representa este producto?
                  </label>
                  <textarea
                    id="ideaInput"
                    placeholder="Ejemplo: Personas jóvenes, sociables, que valoran la tradición y los momentos compartidos..."
                    required
                  ></textarea>
                  <button type="submit" id="submitBtn" style="margin-top: 16px;">
                    <span>📤</span>
                    <span>Enviar Idea</span>
                  </button>
                </form>
              </div>

              <div class="messages-section">
                <div class="messages-title">Ideas Compartidas</div>
                <div class="messages-container" id="messagesContainer">
                  <div class="empty-state">
                    Sé el primero en compartir una idea sobre la segmentación psicográfica
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="guide">
            <div class="guide-title">Guía: Variables Psicográficas</div>
            <div class="guide-grid">
              <div class="guide-section">
                <h4>Estilo de Vida</h4>
                <ul>
                  <li>• Activo vs Sedentario</li>
                  <li>• Social vs Introvertido</li>
                  <li>• Tradicional vs Moderno</li>
                </ul>
              </div>
              <div class="guide-section">
                <h4>Valores</h4>
                <ul>
                  <li>• Familia y tradición</li>
                  <li>• Éxito y logros</li>
                  <li>• Diversión y placer</li>
                </ul>
              </div>
              <div class="guide-section">
                <h4>Personalidad</h4>
                <ul>
                  <li>• Extrovertido vs Introvertido</li>
                  <li>• Aventurero vs Conservador</li>
                  <li>• Líder vs Seguidor</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <script>
          let isRevealed = false;
          let keySequence = '';
          let messages = [];

          // Escuchar secuencia de teclas 1+0
          document.addEventListener('keydown', (event) => {
            keySequence += event.key;
            
            if (keySequence.includes('10')) {
              revealProduct();
              keySequence = '';
            } else if (keySequence.length > 2) {
              keySequence = event.key;
            }
          });

          function revealProduct() {
            if (isRevealed) return;
            
            isRevealed = true;
            const blurOverlay = document.getElementById('blurOverlay');
            const status = document.getElementById('status');
            
            blurOverlay.classList.add('hidden');
            status.textContent = 'Producto revelado: Coca-Cola Classic';
            status.classList.remove('hidden');
            status.classList.add('revealed');
          }

          // Manejar envío de ideas
          document.getElementById('ideaForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const input = document.getElementById('ideaInput');
            const text = input.value.trim();
            
            if (!text) return;
            
            const message = {
              id: Date.now().toString(),
              text: text,
              timestamp: Date.now()
            };
            
            messages.push(message);
            input.value = '';
            renderMessages();
          });

          function renderMessages() {
            const container = document.getElementById('messagesContainer');
            
            if (messages.length === 0) {
              container.innerHTML = '<div class="empty-state">Sé el primero en compartir una idea sobre la segmentación psicográfica</div>';
              return;
            }
            
            container.innerHTML = messages.map(message => \`
              <div class="message">
                <div class="message-text">\${message.text}</div>
                <div class="message-time">\${new Date(message.timestamp).toLocaleTimeString()}</div>
              </div>
            \`).join('');
          }
        </script>
      </body>
      </html>
    `);
  });

  // Página para enviar palabras con estilo de la aplicación
  app.get("/join", (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <title>Participa en la Presentación</title>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet">
        <style>
          :root {
            --primary: 222.2 84% 4.9%;
            --primary-foreground: 210 40% 98%;
            --background: 0 0% 100%;
            --foreground: 222.2 84% 4.9%;
            --muted: 210 40% 96%;
            --muted-foreground: 215.4 16.3% 46.9%;
            --border: 214.3 31.8% 91.4%;
            --chart-1: 12 76% 61%;
            --chart-2: 173 58% 39%;
            --chart-3: 197 37% 24%;
            --chart-4: 43 74% 66%;
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body { 
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--chart-2)) 50%, hsl(var(--chart-3)) 100%);
            min-height: 100vh;
            color: hsl(var(--primary-foreground));
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
          }
          
          .container {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 24px;
            padding: 40px;
            max-width: 500px;
            width: 100%;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
          
          .header {
            text-align: center;
            margin-bottom: 40px;
          }
          
          .title {
            font-family: 'Playfair Display', serif;
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 16px;
            background: linear-gradient(135deg, hsl(var(--primary-foreground)), hsl(var(--chart-4)));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .subtitle {
            font-size: 1.1rem;
            opacity: 0.9;
            font-weight: 400;
          }
          
          .form-container {
            margin-bottom: 30px;
          }
          
          .input-group {
            margin-bottom: 24px;
          }
          
          input {
            width: 100%;
            padding: 16px 20px;
            font-size: 1.1rem;
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.1);
            color: hsl(var(--primary-foreground));
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            font-family: inherit;
          }
          
          input::placeholder {
            color: rgba(255, 255, 255, 0.7);
          }
          
          input:focus {
            outline: none;
            border-color: hsl(var(--chart-4));
            box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.1);
          }
          
          button {
            width: 100%;
            padding: 16px 20px;
            font-size: 1.1rem;
            font-weight: 600;
            background: linear-gradient(135deg, hsl(var(--chart-1)), hsl(var(--chart-4)));
            color: white;
            border: none;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: inherit;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }
          
          button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          }
          
          button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none;
          }
          
          .info {
            text-align: center;
            font-size: 0.9rem;
            opacity: 0.8;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }
          
          .message {
            margin-bottom: 20px;
            border-radius: 12px;
            padding: 16px;
            text-align: center;
            font-weight: 500;
          }
          
          .success {
            background: linear-gradient(135deg, hsl(var(--chart-2)), hsl(var(--chart-1)));
            color: white;
          }
          
          .error {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
          }
          
          .congratulations {
            text-align: center;
            padding: 40px 20px;
          }
          
          .congratulations h1 {
            font-family: 'Playfair Display', serif;
            font-size: 3rem;
            margin-bottom: 20px;
            background: linear-gradient(135deg, hsl(var(--chart-4)), hsl(var(--chart-1)));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .congratulations p {
            font-size: 1.3rem;
            margin-bottom: 30px;
            opacity: 0.9;
          }
          
          .celebration {
            font-size: 4rem;
            margin-bottom: 20px;
            animation: bounce 2s infinite;
          }
          
          @keyframes bounce {
            0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
            40% { transform: translateY(-20px); }
            60% { transform: translateY(-10px); }
          }
          
          .hidden { display: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- Formulario normal -->
          <div id="normalForm">
            <div class="header">
              <h1 class="title">Participa en Vivo</h1>
              <p class="subtitle">Envía una palabra y aparecerá en la presentación</p>
            </div>
            
            <div class="form-container">
              <div id="message"></div>
              <form id="wordForm">
                <div class="input-group">
                  <input 
                    type="text" 
                    id="wordInput" 
                    placeholder="Escribe una palabra (4-15 caracteres)"
                    minlength="4"
                    maxlength="15"
                    required
                  >
                </div>
                <button type="submit" id="submitBtn">Enviar Palabra</button>
              </form>
            </div>
            
            <div class="info">
              <span>✨</span>
              <span>Mínimo 4 caracteres - Aparecerá por 10 segundos</span>
              <span>✨</span>
            </div>
          </div>
          
          <!-- Pantalla de felicitaciones -->
          <div id="congratulationsScreen" class="hidden">
            <div class="congratulations">
              <div class="celebration">🎉</div>
              <h1>¡Felicidades!</h1>
              <p>Has acertado la palabra clave</p>
              <div style="font-size: 2rem; margin: 20px 0;">🏆 MARKETING 🏆</div>
              <p style="font-size: 1rem; opacity: 0.8;">¡Excelente participación en nuestra presentación!</p>
            </div>
          </div>
        </div>

        <script>
          document.getElementById('wordForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const input = document.getElementById('wordInput');
            const button = document.getElementById('submitBtn');
            const message = document.getElementById('message');
            const normalForm = document.getElementById('normalForm');
            const congratulationsScreen = document.getElementById('congratulationsScreen');
            
            const text = input.value.trim();
            if (!text) return;
            
            button.disabled = true;
            button.textContent = 'Enviando...';
            
            try {
              const response = await fetch('/api/words', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
              });
              
              const result = await response.json();
              
              if (response.ok) {
                if (result.special) {
                  // Mostrar pantalla de felicitaciones
                  normalForm.classList.add('hidden');
                  congratulationsScreen.classList.remove('hidden');
                } else {
                  message.innerHTML = '<div class="message success">¡Palabra enviada! 🎉</div>';
                  input.value = '';
                  setTimeout(() => {
                    message.innerHTML = '';
                  }, 3000);
                }
              } else {
                message.innerHTML = '<div class="message error">' + result.error + '</div>';
              }
            } catch (error) {
              message.innerHTML = '<div class="message error">Error de conexión</div>';
            }
            
            button.disabled = false;
            button.textContent = 'Enviar Palabra';
          });
        </script>
      </body>
      </html>
    `);
  });

  const httpServer = createServer(app);

  return httpServer;
}
