import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight, Zap, Brain, Eye, BookOpen, Star, Globe, BarChart3, Calendar, GraduationCap, Info, Megaphone, Smartphone, DollarSign, Thermometer, Sparkles, QrCode } from 'lucide-react';
import Slide from './Slide';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import QRCode from 'qrcode';

import businessMeeting from '@assets/generated_images/Business_team_collaboration_meeting_4013e128.png';
import b2bPartnership from '@assets/generated_images/B2B_partnership_discussion_7b7c6ece.png';
import globalMap from '@assets/generated_images/Global_business_network_map_85708164.png';
import businessSectors from '@assets/generated_images/Business_sectors_diversity_519d8c9d.png';
import smallVsLarge from '@assets/generated_images/Small_vs_large_business_143614a9.png';
import productUsage from '@assets/generated_images/Product_usage_business_context_feecce7e.png';
import friendsGroup from '@assets/generated_images/Friends_social_group_interaction_99ef9c39.png';
import socialMedia from '@assets/generated_images/Social_media_community_connection_803010f1.png';
import modernFamily from '@assets/generated_images/Modern_family_together_home_220c8261.png';
import diverseHousehold from '@assets/generated_images/Diverse_household_types_representation_a8d16c66.png';

// Importando las imágenes reales para las nuevas diapositivas
import diapositiva1Img1 from '@assets/generated_images/diapositiva2-img1.png'; // Grupo de personas trabajando
import diapositiva2Img1 from '@assets/generated_images/diapositiva2-img1.png'; // Familia en mesa
import diapositiva2Img2 from '@assets/generated_images/diapositiva2-img2.png'; // Jóvenes con skateboard
import diapositiva3Img1 from '@assets/generated_images/diapositiva3-img1.png'; // Análisis de redes sociales
import diapositiva4Img1 from '@assets/generated_images/diapositiva4-img1.png'; // Fuentes sociales
import diapositiva4Img2 from '@assets/generated_images/diapositiva4-img2.png'; // Marketing digital
import diapositiva5Img1 from '@assets/generated_images/diapositiva5-img1.png'; // Cultura tradicional
import diapositiva5Img2 from '@assets/generated_images/diapositiva5-img2.png'; // Pirámide social
import diapositiva6Img1 from '@assets/generated_images/diapositiva5-img3.png'; // Redes sociales e influencia
// Para las imágenes finales, usaremos las más representativas
const ultimaImg1 = diapositiva4Img1; // Fuentes informativas
const ultimaImg2 = diapositiva5Img1; // Factores sociales  
const ultimaImg3 = diapositiva6Img1; // Factores de grupo

// Componente para mostrar el número de slide
const SlideNumber = ({ number }: { number: number }) => (
  <div className="absolute bottom-4 left-4 z-50">
    <div className="bg-background/80 backdrop-blur-sm border border-border rounded-lg px-3 py-2 shadow-lg">
      <span className="text-sm font-mono text-muted-foreground">
        {number.toString().padStart(2, '0')}
      </span>
    </div>
  </div>
);

// Componente para el slide interactivo con QR

const InteractiveQRSlide = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  // Generar QR code real
  useEffect(() => {
    const generateQR = async () => {
      try {
        const url = `${window.location.origin}/join`;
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

  return (
    <div className="h-full flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-chart-2/5">
      {/* Contenido principal */}
      <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto px-8">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <QrCode className="w-8 h-8 text-primary" />
            <span className="font-mono text-lg uppercase tracking-wider text-primary font-bold">Interacción en Vivo</span>
          </div>
          
          <h2 className="font-serif text-5xl md:text-7xl font-bold text-foreground leading-tight">
            <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
              ¡Participa Ahora!
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed">
            Escanea el código QR y envía una palabra relacionada con marketing
          </p>
        </div>

        {/* Código QR real */}
        <div className="flex justify-center">
          <div className="bg-white p-8 rounded-2xl shadow-2xl">
            {qrCodeUrl ? (
              <img 
                src={qrCodeUrl} 
                alt="Código QR para participar" 
                className="w-64 h-64 rounded-lg"
              />
            ) : (
              <div className="w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <QrCode className="w-32 h-32 text-gray-400" />
              </div>
            )}
            <p className="text-center mt-4 text-sm text-gray-600 font-mono">
              {window.location.origin}/join
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-muted-foreground">
            Las palabras aparecerán en pantalla por 10 segundos
          </p>
          <div className="flex justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary/50" />
              <span>Máximo 15 caracteres</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-2/50" />
              <span>Tiempo real</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-3/50" />
              <span>Todos los dispositivos</span>
            </div>
          </div>
        </div>
      </div>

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

export const slides = [
  // Slide 1 - Título Principal (NUMERADO)
  {
    id: 1,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          {/* Número de slide */}
          <SlideNumber number={1} />
          
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          {/* Main content */}
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            {/* Hero section */}
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Presentación Académica</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercados
                </span>
              </h1>
              
              <p className="font-mono text-xl md:text-2xl text-muted-foreground uppercase tracking-wider max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
                Variables Estratégicas y Comportamiento del Consumidor
              </p>
            </div>

            {/* Feature cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-24">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl backdrop-blur-sm opacity-0 animate-[slideInLeft_0.8s_ease-out_1s_forwards]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-12 space-y-8">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={globalMap}
                      alt="Red empresarial global"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.3s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-foreground">Mercados Industriales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
                      Análisis profundo de variables clave para la segmentación efectiva en entornos B2B, 
                      considerando ubicación, tipo de organización, tamaño y uso del producto.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl backdrop-blur-sm opacity-0 animate-[slideInRight_0.8s_ease-out_1.2s_forwards]">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-12 space-y-8">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={friendsGroup}
                      alt="Factores sociales en el comportamiento del consumidor"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.5s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                      <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                        <Users className="w-7 h-7 text-chart-2" />
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-foreground">Factores Sociales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                      Comprensión profunda de los grupos de referencia, la influencia familiar y los 
                      factores psicológicos que determinan el comportamiento del consumidor.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Bottom stats */}
            <div className="flex items-center justify-center gap-16 pt-12 opacity-0 animate-[fadeIn_0.8s_ease-out_2.2s_forwards]">
              {[
                { number: '25', label: 'Slides Totales' },
                { number: '4', label: 'Temas Principales' },
                { number: '2', label: 'Enfoques Clave' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl font-bold text-primary">{stat.number}</div>
                  <div className="text-base text-muted-foreground font-mono uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slide 2 - Variables de Segmentación Industrial (NUMERADO)
  {
    id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Número de slide */}
          <SlideNumber number={2} />
          
          {/* Background elements */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-chart-2/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6 opacity-0 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards]">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20">
                    <div className="w-2 h-2 rounded-full bg-chart-2" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Tema 3.5</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                    <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                      Variables de Segmentación Industrial
                    </span>
                  </h2>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    La segmentación de mercados industriales permite dividir a las empresas compradoras
                    en grupos con características y necesidades similares, optimizando estrategias comerciales
                    y maximizando resultados.
                  </p>
                </div>

                {/* Variable cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { 
                      icon: MapPin, 
                      label: 'Ubicación Geográfica', 
                      desc: 'Costos de transporte y diferencias regionales',
                      color: 'chart-2', 
                      delay: '0.5s' 
                    },
                    { 
                      icon: Building2, 
                      label: 'Tipo de Organización', 
                      desc: 'Sector industrial y necesidades específicas',
                      color: 'chart-3', 
                      delay: '0.6s' 
                    },
                    { 
                      icon: TrendingUp, 
                      label: 'Tamaño Empresarial', 
                      desc: 'Capacidad de compra y expectativas',
                      color: 'primary', 
                      delay: '0.7s' 
                    },
                    { 
                      icon: Target, 
                      label: 'Uso del Producto', 
                      desc: 'Destino final y requerimientos técnicos',
                      color: 'chart-4', 
                      delay: '0.8s' 
                    },
                  ].map((item, i) => (
                    <Card
                      key={i}
                      className="group p-6 bg-gradient-to-br from-card to-card/80 border-0 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0"
                      style={{ animation: `slideInUp 0.6s ease-out ${item.delay} forwards` }}
                    >
                      <div className="space-y-3">
                        <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className={`w-6 h-6 text-${item.color}`} />
                        </div>
                        <div>
                          <p className="font-bold text-foreground text-sm mb-1">{item.label}</p>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right visual content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-3xl blur-xl transform rotate-3" />
                  <img
                    src={businessMeeting}
                    alt="Reunión empresarial sobre segmentación industrial"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards] transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_0.9s_forwards]">
                  <div className="relative">
                    <img
                      src={smallVsLarge}
                      alt="Comparación de empresas pequeñas versus grandes"
                      className="w-full rounded-xl shadow-lg object-cover h-32 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
                    <div className="absolute bottom-2 left-2 text-white text-xs font-semibold">Tamaño</div>
                  </div>
                  <div className="relative">
                    <img
                      src={productUsage}
                      alt="Uso de productos en contexto empresarial"
                      className="w-full rounded-xl shadow-lg object-cover h-32 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
                    <div className="absolute bottom-2 left-2 text-white text-xs font-semibold">Uso</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="mt-12 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: Parte Nicole_1760933350093.pdf
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slide 3 - Ubicación Geográfica y Tipo de Organización (NUMERADO)
  {
    id: 3,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
          {/* Número de slide */}
          <SlideNumber number={3} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Ubicación Geográfica y Tipo de Organización
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Dos pilares fundamentales en la estrategia de segmentación empresarial
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Ubicación Geográfica</h3>
              </div>

              <img
                src={businessMeeting}
                alt="Reunión empresarial sobre ubicación geográfica"
                className="w-full h-52 object-cover rounded-xl shadow-lg mb-6 opacity-0 animate-[zoomIn_0.7s_ease-out_1.1s_forwards]"
              />

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  La ubicación física de las empresas compradoras determina aspectos críticos del negocio.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  {[
                    { text: 'Costos de Transporte:', desc: 'Impacto directo en la estructura de precios y competitividad', delay: '1.6s' },
                    { text: 'Logística:', desc: 'Optimización de cadenas de suministro y tiempos de entrega', delay: '1.8s' },
                    { text: 'Diferencias Regionales:', desc: 'Variaciones culturales y económicas entre mercados', delay: '2s' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 opacity-0" style={{ animation: `slideInLeft 0.5s ease-out ${item.delay} forwards` }}>
                      <div className="w-2 h-2 rounded-full bg-chart-2 mt-2 flex-shrink-0" />
                      <span><strong className="text-foreground">{item.text}</strong> {item.desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Tipo de Organización</h3>
              </div>

              <img
                src={b2bPartnership}
                alt="Diferentes tipos de organizaciones empresariales"
                className="w-full h-52 object-cover rounded-xl shadow-lg mb-6 opacity-0 animate-[zoomIn_0.7s_ease-out_1.3s_forwards]"
              />

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
                  El sector determina necesidades específicas y patrones de compra únicos.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Layers, label: 'Manufactura', desc: 'Producción industrial', delay: '1.8s' },
                    { icon: Users, label: 'Educación', desc: 'Instituciones formativas', delay: '1.9s' },
                    { icon: Target, label: 'Salud', desc: 'Servicios médicos', delay: '2s' },
                    { icon: Building2, label: 'Gobierno', desc: 'Sector público', delay: '2.1s' },
                  ].map((sector, i) => (
                    <div key={i} className="p-4 rounded-lg bg-accent/50 opacity-0" style={{ animation: `scaleIn 0.5s ease-out ${sector.delay} forwards` }}>
                      <sector.icon className="w-6 h-6 text-chart-3 mb-2" />
                      <p className="font-semibold text-sm text-foreground">{sector.label}</p>
                      <p className="text-xs text-muted-foreground">{sector.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.3s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte Nicole_1760933350093.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 4,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
          {/* Número de slide */}
          <SlideNumber number={4} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Tamaño y Uso del Producto
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.3s_forwards]">
              Dimensiones organizacionales y aplicación estratégica
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.5s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.8s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Tamaño Organizacional</h3>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.3s_forwards]">
                  El tamaño influye en la capacidad de compra, necesidades y expectativas de servicio.
                </p>
                <div className="space-y-4">
                  <div className="p-5 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border-l-4 border-primary opacity-0 animate-[slideInLeft_0.6s_ease-out_1.5s_forwards]">
                    <p className="font-bold text-foreground mb-2">Grandes Empresas</p>
                    <p className="text-sm text-muted-foreground">Soluciones integrales, contratos de volumen, servicio personalizado y soporte continuo</p>
                  </div>
                  <div className="p-5 rounded-xl bg-gradient-to-r from-chart-3/10 to-transparent border-l-4 border-chart-3 opacity-0 animate-[slideInLeft_0.6s_ease-out_1.7s_forwards]">
                    <p className="font-bold text-foreground mb-2">Pequeñas Empresas</p>
                    <p className="text-sm text-muted-foreground">Flexibilidad, precios accesibles, agilidad en la toma de decisiones</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-4">
                  {['N° Empleados', 'Ventas', 'Capacidad'].map((label, i) => (
                    <div key={i} className="text-center p-4 rounded-lg bg-accent/30 opacity-0" style={{ animation: `fadeInUp 0.5s ease-out ${1.9 + i * 0.1}s forwards` }}>
                      <p className="text-2xl font-bold text-primary">{label}</p>
                      <p className="text-xs text-muted-foreground mt-1">{i === 0 ? 'Métrica clave' : i === 1 ? 'Volumen anual' : 'Productiva'}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInRight_0.8s_ease-out_0.7s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_1s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-4/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Uso del Producto</h3>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.5s_forwards]">
                  El destino final del producto determina requerimientos técnicos y comerciales específicos.
                </p>
                <div className="space-y-3">
                  {[
                    { icon: ShoppingCart, title: 'Consumo Interno', desc: 'Uso dentro de la organización para operaciones diarias', delay: '1.7s' },
                    { icon: Network, title: 'Reventa', desc: 'Comercialización a clientes finales o intermediarios', delay: '1.9s' },
                    { icon: Layers, title: 'Proceso Productivo', desc: 'Insumo o componente para fabricación de productos finales', delay: '2.1s' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-accent/30 opacity-0" style={{ animation: `slideInRight 0.6s ease-out ${item.delay} forwards` }}>
                      <div className="w-10 h-10 rounded-full bg-chart-4/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-chart-4" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-1">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.4s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte Nicole_1760933350093.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 5,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          {/* Número de slide */}
          <SlideNumber number={5} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <p className="font-mono text-sm uppercase tracking-widest text-chart-2 mb-4 opacity-0 animate-[fadeIn_0.5s_ease-out_0.3s_forwards]">Factores Sociales - Parte 2</p>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Influencia de los Factores Sociales
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
              Los factores sociales y de grupo tienen una gran influencia en el proceso de decisión de compra.
              Ninguna persona compra de manera completamente individual.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.7s_forwards]">
              <div className="opacity-0 animate-[fadeIn_0.5s_ease-out_1s_forwards]">
                <h3 className="font-serif text-3xl font-bold text-foreground mb-4">La Influencia Social</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nuestras decisiones de compra están profundamente influenciadas por las personas y grupos
                  con los que convivimos o con los que nos identificamos.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Users, title: 'Grupos de Referencia', desc: 'Influyen en actitudes y comportamientos', delay: '1.5s' },
                  { icon: Home, title: 'Familia', desc: 'El grupo más influyente desde la infancia', delay: '1.7s' },
                  { icon: Network, title: 'Unidad Familiar', desc: 'Decisiones compartidas en el hogar', delay: '1.9s' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-lg bg-gradient-to-r from-accent/50 to-transparent border-l-4 border-chart-2 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${item.delay} forwards` }}>
                    <div className="w-12 h-12 rounded-full bg-chart-2/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-chart-2" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground mb-1">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.9s_forwards]">
              <div className="opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                <h3 className="font-serif text-3xl font-bold text-foreground mb-4">Aprendizaje Social</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Desde la infancia, aprendemos patrones de consumo observando y siendo influenciados
                  por nuestro entorno social inmediato.
                </p>
              </div>

              <img
                src={modernFamily}
                alt="Familia moderna en el hogar"
                className="w-full rounded-xl shadow-lg object-cover h-56 opacity-0 animate-[zoomIn_0.7s_ease-out_1.4s_forwards]"
              />

              <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-chart-3/10 border border-primary/20 opacity-0 animate-[scaleIn_0.6s_ease-out_1.7s_forwards]">
                <div className="flex items-start gap-3 mb-3">
                  <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground mb-2">Concepto Clave:</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Los grupos con los que convivimos sirven como guía para formar gustos,
                      hábitos y estilos de vida, moldeando nuestras preferencias de marca y
                      decisiones de consumo a lo largo del tiempo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Valores', icon: Heart },
                  { label: 'Hábitos', icon: CheckCircle },
                  { label: 'Preferencias', icon: Target },
                  { label: 'Estilos de Vida', icon: Users },
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-lg bg-accent/40 text-center opacity-0" style={{ animation: `fadeInUp 0.5s ease-out ${2 + i * 0.1}s forwards` }}>
                    <item.icon className="w-8 h-8 text-chart-3 mx-auto mb-2" />
                    <p className="font-semibold text-sm text-foreground">{item.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.5s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte diego_1760933360139.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 6,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center">
          {/* Número de slide */}
          <SlideNumber number={6} />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="opacity-0 animate-[fadeInLeft_0.7s_ease-out_0.2s_forwards]">
                <p className="font-mono text-sm uppercase tracking-widest text-chart-2 mb-4">Factores Sociales</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
                  Grupos de Referencia
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                  Conjunto de personas que influyen directa o indirectamente en actitudes, valores,
                  opiniones y comportamientos de un individuo.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Users,
                    title: 'Grupos Primarios',
                    desc: 'Relación directa y frecuente: familia, amigos, compañeros de trabajo. Son quienes más impactan nuestras decisiones diarias.',
                    color: 'primary',
                    delay: '0.6s'
                  },
                  {
                    icon: Network,
                    title: 'Grupos Secundarios',
                    desc: 'Contacto menos constante: asociaciones, clubes, comunidades en redes sociales. Influencia más sutil pero significativa.',
                    color: 'chart-3',
                    delay: '0.9s'
                  },
                  {
                    icon: Target,
                    title: 'Grupos de Aspiración',
                    desc: 'Grupos a los que deseamos pertenecer. Compramos productos que nos identifican con ellos.',
                    color: 'chart-4',
                    delay: '1.2s'
                  },
                  {
                    icon: ArrowRight,
                    title: 'Grupos Disociativos',
                    desc: 'Grupos de los cuales buscamos diferenciarnos. Evitamos productos asociados a estos grupos.',
                    color: 'chart-2',
                    delay: '1.5s'
                  },
                ].map((item, i) => (
                  <Card key={i} className="p-6 opacity-0" style={{ animation: `slideInLeft 0.7s ease-out ${item.delay} forwards` }}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-full bg-${item.color}/10 flex items-center justify-center`}>
                        <item.icon className={`w-6 h-6 text-${item.color}`} />
                      </div>
                      <h4 className="font-bold text-lg text-foreground">{item.title}</h4>
                    </div>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <img
                src={friendsGroup}
                alt="Grupos de referencia y relaciones sociales"
                className="w-full rounded-2xl shadow-2xl object-cover h-72 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-primary/10 border-chart-2 opacity-0 animate-[scaleIn_0.7s_ease-out_1.8s_forwards]">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Ejemplo Práctico:</p>
                    <p className="text-muted-foreground text-sm">
                      Un joven que desea pertenecer a un grupo de deportistas puede comenzar a comprar
                      ropa y accesorios de marcas reconocidas como Nike o Adidas para sentirse identificado
                      con ese <strong>grupo de aspiración</strong>.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte diego_1760933360139.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 7,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          {/* Número de slide */}
          <SlideNumber number={7} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              La Familia: Grupo Más Influyente
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Desde la infancia aprendemos a consumir observando las decisiones de nuestros padres o cuidadores
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <Home className="w-8 h-8 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Roles en la Decisión de Compra</h3>
                  <p className="text-muted-foreground">Cada miembro de la familia desempeña funciones específicas</p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    role: 'Iniciador',
                    icon: Lightbulb,
                    desc: 'Quien propone la compra o identifica la necesidad',
                    example: 'El hijo que pide una consola de videojuegos',
                    color: 'primary',
                    delay: '1.1s'
                  },
                  {
                    role: 'Influenciador',
                    icon: Network,
                    desc: 'Quien da su opinión, aconseja o proporciona información',
                    example: 'El hermano mayor que recomienda una marca',
                    color: 'chart-2',
                    delay: '1.3s'
                  },
                  {
                    role: 'Decisor',
                    icon: Target,
                    desc: 'Quien tiene la última palabra y autoriza la compra',
                    example: 'Los padres que aprueban o rechazan',
                    color: 'chart-3',
                    delay: '1.5s'
                  },
                  {
                    role: 'Comprador',
                    icon: ShoppingCart,
                    desc: 'Quien realiza físicamente la transacción',
                    example: 'El padre que va a la tienda',
                    color: 'chart-4',
                    delay: '1.7s'
                  },
                  {
                    role: 'Usuario',
                    icon: UserCircle,
                    desc: 'Quien finalmente utiliza el producto o servicio',
                    example: 'El hijo que usa la consola',
                    color: 'primary',
                    delay: '1.9s'
                  },
                ].map((item, i) => (
                  <div key={i} className="p-5 rounded-xl bg-gradient-to-r from-accent/40 to-transparent border-l-4 opacity-0"
                    style={{
                      borderColor: `hsl(var(--${item.color}))`,
                      animation: `slideInLeft 0.6s ease-out ${item.delay} forwards`
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-${item.color}/10 flex items-center justify-center flex-shrink-0`}>
                        <item.icon className={`w-6 h-6 text-${item.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-foreground mb-1">{item.role}</p>
                        <p className="text-sm text-muted-foreground mb-2">{item.desc}</p>
                        <p className="text-xs text-muted-foreground italic">Ejemplo: {item.example}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <img
                src={diverseHousehold}
                alt="Familia y roles en decisiones de compra"
                className="w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-3/10 border-primary opacity-0 animate-[scaleIn_0.7s_ease-out_2.1s_forwards]">
                <div className="flex items-start gap-3">
                  <Heart className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-foreground mb-2">Aprendizaje Familiar</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      La familia nos enseña valores, hábitos y preferencias de marca que perduran toda la vida.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_2.3s_forwards]">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">Dato Importante</p>
                <p className="text-sm text-foreground leading-relaxed">
                  Múltiples roles pueden recaer en la misma persona, o varios miembros pueden compartir
                  un mismo rol en diferentes momentos del proceso de compra.
                </p>
              </Card>
            </div>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.6s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte diego_1760933360139.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 8,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Número de slide */}
          <SlideNumber number={8} />
          
          {/* Background elements */}
          <div className="absolute top-10 right-10 w-80 h-80 bg-gradient-to-br from-chart-2/10 to-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-chart-3/10 to-chart-4/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-chart-2/10 border border-chart-2/20 backdrop-blur-sm">
                <Home className="w-4 h-4 text-chart-2" />
                <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Unidad Familiar</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-2 via-primary to-chart-3 bg-clip-text text-transparent">
                  Unidad Familiar y Patrones de Consumo
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
                El tipo de unidad familiar influye profundamente en los productos que se compran y las decisiones que se toman
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left side - Image and definition */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2/20 to-primary/20 rounded-3xl blur-xl transform -rotate-3" />
                  <img
                    src={diverseHousehold}
                    alt="Diferentes unidades familiares y patrones de consumo"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-primary/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_1.2s_forwards]">
                  <div className="flex items-start gap-3">
                    <Users className="w-8 h-8 text-chart-2 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Definición</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Conjunto de personas que conviven en un mismo hogar y comparten responsabilidades,
                        gastos y decisiones de consumo.
                      </p>
                    </div>
                  </div>
                </Card>

                {/* Comparative example */}
                <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-4/10 border-0 opacity-0 animate-[fadeInUp_0.6s_ease-out_1.8s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-bold text-foreground mb-3">Ejemplo Comparativo</p>
                        <div className="space-y-3 text-sm">
                          <div className="p-3 rounded-lg bg-background/50">
                            <p className="text-foreground font-semibold mb-1">Familia con niños pequeños:</p>
                            <p className="text-muted-foreground">
                              Gasta más en alimentos, juguetes, productos escolares y artículos de seguridad infantil
                            </p>
                          </div>
                          <div className="p-3 rounded-lg bg-background/50">
                            <p className="text-foreground font-semibold mb-1">Pareja joven sin hijos:</p>
                            <p className="text-muted-foreground">
                              Destina más dinero a viajes, entretenimiento, tecnología y experiencias de ocio
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right side - Types of family units */}
              <div className="lg:col-span-7 space-y-6">
                <div className="opacity-0 animate-[slideInRight_0.8s_ease-out_0.9s_forwards]">
                  <h3 className="font-serif text-3xl font-bold text-foreground mb-6">Tipos de Unidad Familiar</h3>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    {
                      icon: Home,
                      type: 'Familias Tradicionales',
                      desc: 'Padre, madre e hijos',
                      pattern: 'Mayor gasto en educación, alimentos y productos para el hogar',
                      color: 'chart-2',
                      gradient: 'from-chart-2/10 to-chart-2/5',
                      delay: '1.2s'
                    },
                    {
                      icon: UserCircle,
                      type: 'Familias Monoparentales',
                      desc: 'Un solo padre o madre con hijos',
                      pattern: 'Enfoque en practicidad, ahorro de tiempo y multifuncionalidad',
                      color: 'primary',
                      gradient: 'from-primary/10 to-primary/5',
                      delay: '1.4s'
                    },
                    {
                      icon: Users,
                      type: 'Parejas sin Hijos',
                      desc: 'Jóvenes o adultos sin descendencia',
                      pattern: 'Mayor inversión en viajes, entretenimiento, tecnología y experiencias',
                      color: 'chart-3',
                      gradient: 'from-chart-3/10 to-chart-3/5',
                      delay: '1.6s'
                    },
                    {
                      icon: UserCircle,
                      type: 'Personas que Viven Solas',
                      desc: 'Hogares unipersonales',
                      pattern: 'Productos individuales, servicios de conveniencia y entretenimiento personal',
                      color: 'chart-4',
                      gradient: 'from-chart-4/10 to-chart-4/5',
                      delay: '1.8s'
                    },
                  ].map((item, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-r ${item.gradient} border-0 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0`}
                      style={{ animation: `slideInRight 0.6s ease-out ${item.delay} forwards` }}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-${item.color}/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className={`w-6 h-6 text-${item.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-foreground mb-1">{item.type}</p>
                          <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                          <p className="text-xs text-foreground/80 italic leading-relaxed">{item.pattern}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Insight card */}
                <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 opacity-0 animate-[fadeInUp_0.6s_ease-out_2.2s_forwards]">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Insight Clave</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        No todas las familias son iguales. Comprender la estructura y composición del hogar
                        es fundamental para adaptar estrategias de marketing y desarrollar productos que
                        respondan a necesidades específicas de cada tipo de unidad familiar.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.6s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: Parte diego_1760933360139.pdf
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slides de Melody (9-13)
  {
    id: 9,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Número de slide */}
          <SlideNumber number={9} />
          
          {/* Modern background elements */}
          <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-br from-chart-4/10 to-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-chart-2/10 to-chart-3/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-chart-4/10 border border-chart-4/20 backdrop-blur-sm">
                <Zap className="w-4 h-4 text-chart-4" />
                <span className="font-mono text-sm uppercase tracking-wider text-chart-4 font-semibold">Factores Situacionales</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-4 via-primary to-chart-2 bg-clip-text text-transparent">
                  Cuándo, Dónde, Por Qué y Cómo Compran
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                El proceso de decisión de compra no solo depende de los gustos o la personalidad del consumidor, 
                sino también del contexto específico en el que se realiza la compra.
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7">
                <Card className="p-10 bg-gradient-to-br from-card via-card/95 to-card/90 border-0 shadow-2xl backdrop-blur-sm opacity-0 animate-[slideInLeft_0.8s_ease-out_0.7s_forwards]">
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-chart-4/20 to-primary/20 flex items-center justify-center">
                        <Target className="w-8 h-8 text-chart-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-3xl font-bold text-foreground">Factores Situacionales</h3>
                        <p className="text-muted-foreground">Influencias externas en las decisiones de compra</p>
                      </div>
                    </div>

                    <p className="text-lg text-foreground leading-relaxed">
                      A este conjunto de influencias externas se le llama factores situacionales. 
                      Estos factores explican cuándo, dónde, por qué y cómo compran las personas.
                    </p>
                    
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-chart-4/10 to-primary/10 border border-chart-4/20">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-chart-4/20 flex items-center justify-center flex-shrink-0">
                          <Lightbulb className="w-5 h-5 text-chart-4" />
                        </div>
                        <div>
                          <p className="font-bold text-foreground mb-2">Concepto Clave:</p>
                          <p className="text-muted-foreground leading-relaxed">
                            Los factores situacionales pueden hacer que una misma persona tome decisiones 
                            diferentes según la situación específica en la que se encuentre.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right visual content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-4/20 to-primary/20 rounded-3xl blur-xl transform -rotate-3" />
                  <img
                    src={socialMedia}
                    alt="Contexto situacional en decisiones de compra"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.9s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Four dimensions grid */}
                <div className="grid grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_1.4s_forwards]">
                  {[
                    { icon: Users, label: 'Contexto Social', desc: 'Con quién compra', color: 'primary', gradient: 'from-primary/10 to-primary/5' },
                    { icon: MapPin, label: 'Ubicación', desc: 'Dónde se realiza', color: 'chart-2', gradient: 'from-chart-2/10 to-chart-2/5' },
                    { icon: Target, label: 'Propósito', desc: 'Por qué compra', color: 'chart-3', gradient: 'from-chart-3/10 to-chart-3/5' },
                    { icon: ShoppingCart, label: 'Método', desc: 'Cómo compra', color: 'chart-4', gradient: 'from-chart-4/10 to-chart-4/5' },
                  ].map((item, i) => (
                    <Card key={i} className={`group p-5 bg-gradient-to-br ${item.gradient} border-0 shadow-lg hover:shadow-xl transition-all duration-500`}>
                      <div className="text-center space-y-3">
                        <div className={`w-12 h-12 rounded-xl bg-${item.color}/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className={`w-6 h-6 text-${item.color}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-foreground mb-1">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-4" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: Parte melody.docx
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 10,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          {/* Número de slide */}
          <SlideNumber number={10} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Las Cuatro Dimensiones del Comportamiento
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Comprender cuándo, dónde, por qué y cómo compran los consumidores
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                id: 'cuando',
                icon: Users,
                title: 'Cuándo Compran',
                desc: 'Los consumidores suelen modificar su comportamiento según la hora del día, el día de la semana, la temporada o una fecha especial.',
                examples: ['Compras navideñas en diciembre', 'Café por las mañanas', 'Ropa de verano en primavera'],
                color: 'primary',
                delay: '0.6s'
              },
              {
                id: 'donde',
                icon: MapPin,
                title: 'Dónde Compran',
                desc: 'El lugar de compra influye significativamente en las decisiones del consumidor y en su experiencia de compra.',
                examples: ['Tienda física tradicional', 'Centro comercial', 'Mercado local', 'Tienda en línea'],
                color: 'chart-2',
                delay: '0.8s'
              },
              {
                id: 'porque',
                icon: Target,
                title: 'Por Qué Compran',
                desc: 'Las motivaciones detrás de la compra pueden variar desde necesidades básicas hasta deseos emocionales.',
                examples: ['Necesidad urgente', 'Regalo especial', 'Recompensa personal', 'Presión social'],
                color: 'chart-3',
                delay: '1.0s'
              },
              {
                id: 'como',
                title: 'Cómo Compran',
                icon: ShoppingCart,
                desc: 'La manera en que el consumidor realiza la compra, incluyendo si lo hace solo o acompañado, planificado o por impulso.',
                examples: ['Solo vs acompañado', 'Planificado vs impulso', 'Efectivo vs tarjeta', 'Presencial vs online'],
                color: 'chart-4',
                delay: '1.2s'
              },
            ].map((dimension, i) => (
              <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${dimension.delay} forwards` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-${dimension.color}/10 flex items-center justify-center`}>
                    <dimension.icon className={`w-6 h-6 text-${dimension.color}`} />
                  </div>
                  <h3 className="font-bold text-xl text-foreground">{dimension.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">{dimension.desc}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">Ejemplos:</p>
                  <div className="grid grid-cols-1 gap-1">
                    {dimension.examples.map((example, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full bg-${dimension.color}`} />
                        <span className="text-sm text-muted-foreground">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte melody.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 11,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
          {/* Número de slide */}
          <SlideNumber number={11} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Segmentación de Mercado
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              El proceso mediante el cual una empresa divide el mercado total en grupos más pequeños 
              de consumidores que tienen características, necesidades o comportamientos similares.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Concepto Fundamental</h3>
                  <p className="text-muted-foreground">División estratégica del mercado</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  La segmentación permite a las empresas identificar y dirigirse a grupos específicos 
                  de consumidores con estrategias personalizadas y más efectivas.
                </p>
                
                <div className="space-y-3">
                  {[
                    { icon: Users, title: 'Características Similares', desc: 'Demografía, psicografía, geografía', delay: '1.5s' },
                    { icon: Heart, title: 'Necesidades Comunes', desc: 'Problemas y deseos compartidos', delay: '1.7s' },
                    { icon: TrendingUp, title: 'Comportamientos Afines', desc: 'Patrones de compra y uso similares', delay: '1.9s' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-accent/30 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${item.delay} forwards` }}>
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-1">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <img
                src={globalMap}
                alt="Segmentación de mercados globales"
                className="w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-3/10 border-primary opacity-0 animate-[scaleIn_0.7s_ease-out_2.1s_forwards]">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-foreground mb-2">Objetivo Principal</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Crear estrategias de marketing más precisas y efectivas que respondan 
                      específicamente a las necesidades de cada segmento identificado.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.4s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte melody.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 12,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Número de slide */}
          <SlideNumber number={12} />
          
          {/* Background elements */}
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-chart-2/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-chart-3/10 to-chart-4/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Beneficios Estratégicos</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Ventajas de la Segmentación
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
                Beneficios estratégicos que obtienen las empresas al segmentar efectivamente sus mercados
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left side - Advantages cards */}
              <div className="lg:col-span-7 grid grid-cols-1 gap-6">
                {[
                  {
                    icon: Users,
                    title: 'Mejor Conocimiento del Cliente',
                    desc: 'Comprensión profunda de las necesidades, preferencias y comportamientos específicos de cada segmento.',
                    color: 'primary',
                    gradient: 'from-primary/10 to-primary/5',
                    delay: '0.6s'
                  },
                  {
                    icon: Target,
                    title: 'Estrategias de Marketing Más Efectivas',
                    desc: 'Mensajes personalizados y canales específicos que resuenan mejor con cada grupo objetivo.',
                    color: 'chart-2',
                    gradient: 'from-chart-2/10 to-chart-2/5',
                    delay: '0.8s'
                  },
                  {
                    icon: Heart,
                    title: 'Mayor Satisfacción del Cliente',
                    desc: 'Productos y servicios que se adaptan mejor a las necesidades específicas de cada segmento.',
                    color: 'chart-3',
                    gradient: 'from-chart-3/10 to-chart-3/5',
                    delay: '1.0s'
                  },
                  {
                    icon: TrendingUp,
                    title: 'Uso Eficiente de los Recursos',
                    desc: 'Optimización del presupuesto de marketing al dirigirse a los segmentos más rentables.',
                    color: 'chart-4',
                    gradient: 'from-chart-4/10 to-chart-4/5',
                    delay: '1.2s'
                  },
                  {
                    icon: CheckCircle,
                    title: 'Ventaja Competitiva',
                    desc: 'Diferenciación en el mercado al atender mejor las necesidades específicas de cada segmento.',
                    color: 'primary',
                    gradient: 'from-primary/10 to-primary/5',
                    delay: '1.4s'
                  },
                ].map((advantage, i) => (
                  <Card key={i} className={`group p-6 bg-gradient-to-r ${advantage.gradient} border-0 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0`} style={{ animation: `slideInLeft 0.7s ease-out ${advantage.delay} forwards` }}>
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-${advantage.color}/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <advantage.icon className={`w-6 h-6 text-${advantage.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-foreground mb-2">{advantage.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{advantage.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Right side - Visual content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-3/20 rounded-3xl blur-xl transform rotate-3" />
                  <img
                    src={businessSectors}
                    alt="Ventajas de la segmentación de mercados"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_1.6s_forwards]">
                  <Card className="p-4 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-0">
                    <div className="text-2xl font-bold text-primary mb-1">85%</div>
                    <div className="text-xs text-muted-foreground">Mayor efectividad</div>
                  </Card>
                  <Card className="p-4 text-center bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-0">
                    <div className="text-2xl font-bold text-chart-2 mb-1">60%</div>
                    <div className="text-xs text-muted-foreground">Mejor ROI</div>
                  </Card>
                </div>

                {/* Insight card */}
                <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_1.8s_forwards]">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Insight Clave</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Las empresas que implementan segmentación efectiva reportan un aumento 
                        promedio del 60% en la satisfacción del cliente y 40% en retención.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: Parte melody.docx
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 13,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          {/* Número de slide */}
          <SlideNumber number={13} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Desventajas de la Segmentación
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Retos y limitaciones que deben considerar las empresas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                {
                  icon: TrendingUp,
                  title: 'Mayor Costo',
                  desc: 'Desarrollar estrategias específicas para cada segmento requiere más recursos financieros y humanos.',
                  color: 'chart-2',
                  delay: '0.6s'
                },
                {
                  icon: Target,
                  title: 'Riesgo de Segmentar Demasiado',
                  desc: 'Crear demasiados segmentos pequeños puede resultar en mercados no rentables o difíciles de atender.',
                  color: 'chart-3',
                  delay: '0.8s'
                },
                {
                  icon: Users,
                  title: 'Dificultad para Obtener Información Precisa',
                  desc: 'Recopilar datos confiables sobre cada segmento puede ser complejo y costoso.',
                  color: 'chart-4',
                  delay: '1.0s'
                },
                {
                  icon: Network,
                  title: 'Competencia en los Mismos Segmentos',
                  desc: 'Múltiples empresas pueden dirigirse a los segmentos más atractivos, intensificando la competencia.',
                  color: 'primary',
                  delay: '1.2s'
                },
              ].map((disadvantage, i) => (
                <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInLeft 0.7s ease-out ${disadvantage.delay} forwards` }}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-full bg-${disadvantage.color}/10 flex items-center justify-center`}>
                      <disadvantage.icon className={`w-6 h-6 text-${disadvantage.color}`} />
                    </div>
                    <h3 className="font-bold text-lg text-foreground">{disadvantage.title}</h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">{disadvantage.desc}</p>
                </Card>
              ))}
            </div>

            <div className="space-y-6">
              <img
                src={smallVsLarge}
                alt="Desafíos en la segmentación de mercados"
                className="w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-chart-4/10 border-chart-2 opacity-0 animate-[scaleIn_0.7s_ease-out_1.4s_forwards]">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-8 h-8 text-chart-2 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-foreground mb-2">Consideración Importante</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      A pesar de estas desventajas, los beneficios de una segmentación bien ejecutada 
                      generalmente superan los costos y riesgos asociados.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_1.6s_forwards]">
                <p className="text-xs font-mono uppercase tracking-wider text-chart-3 mb-3">Recomendación</p>
                <p className="text-sm text-foreground leading-relaxed">
                  Es crucial encontrar el equilibrio adecuado entre la especificidad de los segmentos 
                  y la viabilidad económica de atenderlos efectivamente.
                </p>
              </Card>
            </div>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte melody.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slides de Misael (14-18)
  {
    id: 14,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Número de slide */}
          <SlideNumber number={14} />
          
          {/* Background elements */}
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-chart-3/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-chart-2/10 to-chart-4/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <Brain className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Factores Psicológicos</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Factores Psicológicos en la Segmentación
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                Los factores psicológicos son fundamentales para comprender por qué los consumidores compran, 
                cómo piensan y qué los impulsa a actuar en el mercado.
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left side - Image and description */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-3/20 rounded-3xl blur-xl transform -rotate-3" />
                  <img
                    src={socialMedia}
                    alt="Comportamiento psicológico del consumidor"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.7s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-3/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_1.2s_forwards]">
                  <div className="flex items-start gap-3">
                    <UserCircle className="w-8 h-8 text-primary flex-shrink-0" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Comprensión Psicológica</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Cada persona reacciona de manera distinta ante los estímulos del mercado, 
                        influenciada por sus experiencias, personalidad y contexto social.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right side - Content and factors */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.9s_forwards]">
                  <p className="text-lg text-foreground leading-relaxed">
                    Estos factores ayudan a las empresas a crear estrategias más efectivas para atraer 
                    y fidelizar clientes, conectando emocionalmente con cada segmento específico.
                  </p>
                  
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-chart-3/10 border border-primary/20">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-2">Importancia Estratégica:</p>
                        <p className="text-muted-foreground leading-relaxed">
                          Conocer estos factores permite crear estrategias más efectivas, conectar 
                          emocionalmente con el cliente y aumentar su fidelidad hacia la marca.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Five psychological factors */}
                <div className="grid grid-cols-1 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_1.4s_forwards]">
                  {[
                    { icon: Target, label: 'Motivación', desc: 'Impulsos internos que mueven al consumidor a satisfacer necesidades', color: 'primary', gradient: 'from-primary/10 to-primary/5' },
                    { icon: Eye, label: 'Percepción', desc: 'Interpretación personal de estímulos del mercado y marcas', color: 'chart-2', gradient: 'from-chart-2/10 to-chart-2/5' },
                    { icon: BookOpen, label: 'Aprendizaje', desc: 'Cambios de comportamiento basados en experiencias pasadas', color: 'chart-3', gradient: 'from-chart-3/10 to-chart-3/5' },
                    { icon: Heart, label: 'Personalidad', desc: 'Rasgos únicos que determinan preferencias y decisiones', color: 'chart-4', gradient: 'from-chart-4/10 to-chart-4/5' },
                    { icon: Star, label: 'Actitud', desc: 'Predisposición positiva o negativa hacia productos y marcas', color: 'primary', gradient: 'from-primary/10 to-primary/5' },
                  ].map((item, i) => (
                    <Card key={i} className={`group p-5 bg-gradient-to-r ${item.gradient} border-0 shadow-md hover:shadow-lg transition-all duration-300`}>
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-${item.color}/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className={`w-6 h-6 text-${item.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-foreground mb-2">{item.label}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: Parte misael.docx
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 15,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          {/* Número de slide */}
          <SlideNumber number={15} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Motivación y Percepción
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Los primeros dos elementos fundamentales del comportamiento psicológico del consumidor
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Motivación</h3>
                  <p className="text-muted-foreground">El impulso interno que mueve al consumidor</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Impulso interno que mueve al consumidor a satisfacer una necesidad específica.
                </p>
                
                <div className="p-5 rounded-xl bg-gradient-to-r from-primary/10 to-transparent border-l-4 border-primary opacity-0 animate-[slideInLeft_0.6s_ease-out_1.5s_forwards]">
                  <p className="font-bold text-foreground mb-2">Ejemplo Práctico:</p>
                  <p className="text-sm text-muted-foreground">
                    Comprar ropa deportiva para verse bien o sentirse saludable. La motivación puede ser 
                    estética (verse mejor) o de bienestar (sentirse más saludable y activo).
                  </p>
                </div>

                <div className="space-y-2 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                  <p className="text-sm font-semibold text-foreground">Tipos de Motivación:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {['Necesidades básicas', 'Deseos emocionales', 'Aspiraciones sociales', 'Autorrealización'].map((type, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-sm text-muted-foreground">{type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <UserCircle className="w-8 h-8 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Percepción</h3>
                  <p className="text-muted-foreground">Interpretación de estímulos del mercado</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  Forma en que las personas interpretan los estímulos del mercado. Un empaque o color 
                  puede influir en cómo se percibe la calidad.
                </p>
                
                <div className="p-5 rounded-xl bg-gradient-to-r from-chart-2/10 to-transparent border-l-4 border-chart-2 opacity-0 animate-[slideInRight_0.6s_ease-out_1.7s_forwards]">
                  <p className="font-bold text-foreground mb-2">Ejemplo Práctico:</p>
                  <p className="text-sm text-muted-foreground">
                    Un producto con empaque elegante y colores sofisticados puede percibirse como de mayor 
                    calidad, incluso si el contenido es similar a uno con empaque más simple.
                  </p>
                </div>

                <div className="space-y-2 opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                  <p className="text-sm font-semibold text-foreground">Elementos que Influyen:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {['Colores y diseño', 'Precio percibido', 'Marca y reputación', 'Experiencias previas'].map((element, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-chart-2" />
                        <span className="text-sm text-muted-foreground">{element}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="mt-8">
            <img
              src={socialMedia}
              alt="Motivación y percepción en el comportamiento del consumidor"
              className="w-full rounded-2xl shadow-2xl object-cover h-64 opacity-0 animate-[zoomIn_0.8s_ease-out_2.1s_forwards]"
            />
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.4s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte misael.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 16,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Aprendizaje y Personalidad
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Cómo las experiencias pasadas y los rasgos individuales moldean las decisiones de compra
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Aprendizaje</h3>
                  <p className="text-muted-foreground">Cambio basado en la experiencia</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Cambio de comportamiento basado en la experiencia con una marca o producto.
                </p>
                
                <div className="p-5 rounded-xl bg-gradient-to-r from-chart-3/10 to-transparent border-l-4 border-chart-3 opacity-0 animate-[slideInLeft_0.6s_ease-out_1.5s_forwards]">
                  <p className="font-bold text-foreground mb-2">Ejemplo Práctico:</p>
                  <p className="text-sm text-muted-foreground">
                    Si una compra fue positiva, se repite. Un cliente que tuvo una excelente experiencia 
                    con un restaurante probablemente regresará y lo recomendará a otros.
                  </p>
                </div>

                <div className="space-y-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                  <p className="text-sm font-semibold text-foreground">Tipos de Aprendizaje:</p>
                  {[
                    { type: 'Por Experiencia', desc: 'Uso directo del producto' },
                    { type: 'Por Observación', desc: 'Viendo a otros consumir' },
                    { type: 'Por Información', desc: 'Publicidad y recomendaciones' },
                  ].map((learning, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent/30">
                      <div className="w-2 h-2 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-foreground">{learning.type}</p>
                        <p className="text-xs text-muted-foreground">{learning.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-4/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-chart-4" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Personalidad</h3>
                  <p className="text-muted-foreground">Rasgos únicos del individuo</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  Rasgos que determinan cómo actúa y elige el consumidor según su forma de ser.
                </p>
                
                <div className="p-5 rounded-xl bg-gradient-to-r from-chart-4/10 to-transparent border-l-4 border-chart-4 opacity-0 animate-[slideInRight_0.6s_ease-out_1.7s_forwards]">
                  <p className="font-bold text-foreground mb-2">Ejemplo Práctico:</p>
                  <p className="text-sm text-muted-foreground">
                    Marcas dinámicas para personas activas, marcas discretas para personas tranquilas. 
                    Nike atrae a personalidades deportivas, mientras que marcas como Muji atraen a personalidades minimalistas.
                  </p>
                </div>

                <div className="space-y-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                  <p className="text-sm font-semibold text-foreground">Tipos de Personalidad:</p>
                  {[
                    { type: 'Extrovertida', desc: 'Marcas llamativas y sociales' },
                    { type: 'Introvertida', desc: 'Marcas discretas y funcionales' },
                    { type: 'Aventurera', desc: 'Productos innovadores y únicos' },
                    { type: 'Conservadora', desc: 'Marcas tradicionales y confiables' },
                  ].map((personality, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-accent/30">
                      <div className="w-2 h-2 rounded-full bg-chart-4 mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm text-foreground">{personality.type}</p>
                        <p className="text-xs text-muted-foreground">{personality.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte misael.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 17,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-8 pb-16">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Actitud del Consumidor
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              La predisposición positiva o negativa hacia un producto o marca, formada por experiencias, 
              creencias y emociones
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Formación de Actitudes</h3>
                  <p className="text-muted-foreground">Cómo se desarrollan las preferencias</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Las actitudes se forman a través de múltiples factores que influyen en la percepción 
                  del consumidor hacia una marca o producto específico.
                </p>
                
                <div className="space-y-3">
                  {[
                    {
                      icon: Users,
                      title: 'Experiencias Personales',
                      desc: 'Interacciones directas con el producto o servicio',
                      color: 'primary',
                      delay: '1.5s'
                    },
                    {
                      icon: Lightbulb,
                      title: 'Creencias',
                      desc: 'Ideas preconcebidas sobre la marca o categoría',
                      color: 'chart-2',
                      delay: '1.7s'
                    },
                    {
                      icon: Heart,
                      title: 'Emociones',
                      desc: 'Sentimientos asociados con la marca',
                      color: 'chart-3',
                      delay: '1.9s'
                    },
                    {
                      icon: Network,
                      title: 'Influencia Social',
                      desc: 'Opiniones de familiares, amigos y grupos de referencia',
                      color: 'chart-4',
                      delay: '2.1s'
                    },
                  ].map((factor, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-accent/30 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${factor.delay} forwards` }}>
                      <div className={`w-10 h-10 rounded-full bg-${factor.color}/20 flex items-center justify-center flex-shrink-0`}>
                        <factor.icon className={`w-5 h-5 text-${factor.color}`} />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-1">{factor.title}</p>
                        <p className="text-sm text-muted-foreground">{factor.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <img
                src={modernFamily}
                alt="Actitudes del consumidor hacia las marcas"
                className="w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-3/10 border-primary opacity-0 animate-[scaleIn_0.7s_ease-out_2.3s_forwards]">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Componentes de la Actitud</p>
                      <div className="space-y-3 text-sm">
                        <div className="p-3 rounded-lg bg-background/50">
                          <p className="text-foreground font-semibold mb-1">Cognitivo:</p>
                          <p className="text-muted-foreground">Lo que el consumidor sabe o cree sobre la marca</p>
                        </div>
                        <div className="p-3 rounded-lg bg-background/50">
                          <p className="text-foreground font-semibold mb-1">Afectivo:</p>
                          <p className="text-muted-foreground">Los sentimientos hacia la marca (me gusta/no me gusta)</p>
                        </div>
                        <div className="p-3 rounded-lg bg-background/50">
                          <p className="text-foreground font-semibold mb-1">Conductual:</p>
                          <p className="text-muted-foreground">La intención de comprar o recomendar</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_2.5s_forwards]">
                <p className="text-xs font-mono uppercase tracking-wider text-chart-3 mb-3">Insight Clave</p>
                <p className="text-sm text-foreground leading-relaxed">
                  Las actitudes son relativamente estables pero pueden cambiar con el tiempo a través 
                  de nuevas experiencias, información o cambios en las circunstancias personales.
                </p>
              </Card>
            </div>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte misael.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 18,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-8 pb-16">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Estrategias Psicológicas Efectivas
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Conocer estos factores permite crear estrategias más efectivas, conectar emocionalmente 
              con el cliente y aumentar su fidelidad
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: 'Estrategias Más Efectivas',
                desc: 'Desarrollar campañas que resuenen con las motivaciones y percepciones específicas de cada segmento.',
                examples: ['Mensajes personalizados', 'Canales apropiados', 'Timing óptimo'],
                color: 'primary',
                delay: '0.6s'
              },
              {
                icon: Heart,
                title: 'Conexión Emocional',
                desc: 'Crear vínculos emocionales profundos que van más allá de las características funcionales del producto.',
                examples: ['Storytelling auténtico', 'Valores compartidos', 'Experiencias memorables'],
                color: 'chart-2',
                delay: '0.8s'
              },
              {
                icon: CheckCircle,
                title: 'Fidelidad del Cliente',
                desc: 'Construir relaciones duraderas basadas en la comprensión profunda de las necesidades psicológicas.',
                examples: ['Programas de lealtad', 'Atención personalizada', 'Mejora continua'],
                color: 'chart-3',
                delay: '1.0s'
              },
            ].map((strategy, i) => (
              <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${strategy.delay} forwards` }}>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-${strategy.color}/10 flex items-center justify-center`}>
                    <strategy.icon className={`w-6 h-6 text-${strategy.color}`} />
                  </div>
                  <h3 className="font-bold text-lg text-foreground">{strategy.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">{strategy.desc}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">Aplicaciones:</p>
                  <div className="space-y-1">
                    {strategy.examples.map((example, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full bg-${strategy.color}`} />
                        <span className="text-sm text-muted-foreground">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-6">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-4/10 border-primary opacity-0 animate-[scaleIn_0.8s_ease-out_1.4s_forwards]">
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <Lightbulb className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-foreground">Conclusión</h3>
                </div>
                
                <p className="text-lg text-foreground leading-relaxed max-w-4xl mx-auto">
                  Los cinco elementos psicológicos (motivación, percepción, aprendizaje, personalidad y actitud) 
                  trabajan en conjunto para influir en cada decisión de compra. Las empresas que comprenden 
                  y aplican estos conocimientos pueden crear experiencias más relevantes y satisfactorias 
                  para sus clientes.
                </p>
                
                <div className="grid grid-cols-5 gap-4 mt-8">
                  {[
                    { icon: Target, label: 'Motivación', color: 'primary' },
                    { icon: UserCircle, label: 'Percepción', color: 'chart-2' },
                    { icon: TrendingUp, label: 'Aprendizaje', color: 'chart-3' },
                    { icon: Heart, label: 'Personalidad', color: 'chart-4' },
                    { icon: CheckCircle, label: 'Actitud', color: 'primary' },
                  ].map((element, i) => (
                    <div key={i} className="text-center p-4 rounded-lg bg-background/50 opacity-0" style={{ animation: `fadeInUp 0.5s ease-out ${1.8 + i * 0.1}s forwards` }}>
                      <element.icon className={`w-8 h-8 text-${element.color} mx-auto mb-2`} />
                      <p className="font-semibold text-sm text-foreground">{element.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.5s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte misael.docx
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  // Nuevas diapositivas basadas en nuevo.txt
  {
    id: 19,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          {/* Main content */}
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            {/* Hero section */}
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Comportamiento del Consumidor</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercado
                </span>
              </h1>
              
              <p className="font-mono text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards] leading-relaxed">
                ¿Alguna vez se han preguntado por qué preferimos una marca sobre otra, 
                o qué nos lleva a elegir un producto?
              </p>
            </div>

            {/* Visual element */}
            <div className="relative opacity-0 animate-[scaleIn_0.8s_ease-out_0.8s_forwards]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-2/20 rounded-3xl blur-xl transform rotate-3" />
              <img
                src={diapositiva1Img1}
                alt="Grupo de personas representando diferentes preferencias de consumo"
                className="relative w-full max-w-2xl mx-auto rounded-2xl shadow-2xl object-cover h-80 hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Bottom insight */}
            <div className="opacity-0 animate-[fadeIn_0.8s_ease-out_1.2s_forwards]">
              <Card className="p-8 bg-gradient-to-br from-card via-card/95 to-card/90 border-0 shadow-2xl backdrop-blur-sm max-w-4xl mx-auto">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Lightbulb className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-foreground mb-2 text-lg">Reflexión Inicial</p>
                    <p className="text-muted-foreground leading-relaxed">
                      Nuestras decisiones de compra no son aleatorias. Están influenciadas por múltiples factores 
                      que van desde nuestro entorno social hasta nuestras experiencias personales y el contexto 
                      en el que nos encontramos.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 20,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Background elements */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-chart-2/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6 opacity-0 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards]">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20">
                    <div className="w-2 h-2 rounded-full bg-chart-2" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Factores de Influencia</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                    <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                      Factores que Influyen en la Decisión de Compra
                    </span>
                  </h2>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    El proceso de decisión de compra está influenciado por diversos factores que se clasifican 
                    en tres categorías principales, cada una con características y efectos específicos.
                  </p>
                </div>

                {/* Factor cards */}
                <div className="space-y-4">
                  {[
                    { 
                      icon: Info, 
                      label: 'Factores Informativos', 
                      desc: 'Fuentes de información que guían nuestras decisiones',
                      color: 'chart-2', 
                      delay: '0.5s' 
                    },
                    { 
                      icon: Users, 
                      label: 'Factores Sociales', 
                      desc: 'Influencia del entorno social y cultural',
                      color: 'chart-3', 
                      delay: '0.7s' 
                    },
                    { 
                      icon: Network, 
                      label: 'Factores de Grupo', 
                      desc: 'Impacto de los grupos de referencia y pertenencia',
                      color: 'primary', 
                      delay: '0.9s' 
                    },
                  ].map((item, i) => (
                    <Card
                      key={i}
                      className="group p-6 bg-gradient-to-br from-card to-card/80 border-0 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0"
                      style={{ animation: `slideInLeft 0.6s ease-out ${item.delay} forwards` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-xl bg-${item.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <item.icon className={`w-7 h-7 text-${item.color}`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-foreground text-lg mb-1">{item.label}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right visual content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2/20 to-primary/20 rounded-3xl blur-xl transform -rotate-3" />
                  <img
                    src={diapositiva2Img1}
                    alt="Familia tomando decisiones de compra juntos"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="relative opacity-0 animate-[fadeIn_0.6s_ease-out_1.2s_forwards]">
                  <img
                    src={diapositiva2Img2}
                    alt="Jóvenes influenciándose mutuamente en decisiones de compra"
                    className="w-full rounded-xl shadow-lg object-cover h-48 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-semibold text-sm">Influencia Social</p>
                    <p className="text-xs opacity-90">Decisiones compartidas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Source */}
            <div className="mt-12 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <p className="text-sm text-muted-foreground font-mono">
                  Fuente: nuevo.txt - Factores de Decisión de Compra
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 21,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
              ¿Qué son los Factores de Compra?
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards] leading-relaxed">
              Son todos los elementos que afectan la forma en que el consumidor piensa, siente y actúa antes de comprar un producto
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Definición</h3>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Los factores de compra son elementos multidimensionales que influyen en el proceso cognitivo, 
                  emocional y conductual del consumidor.
                </p>

                <div className="space-y-4">
                  {[
                    { aspect: 'Piensa', desc: 'Procesamiento cognitivo de información', icon: Brain, color: 'primary' },
                    { aspect: 'Siente', desc: 'Respuestas emocionales y afectivas', icon: Heart, color: 'chart-2' },
                    { aspect: 'Actúa', desc: 'Comportamientos y decisiones finales', icon: Target, color: 'chart-3' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-lg bg-accent/30 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${1.4 + i * 0.2}s forwards` }}>
                      <div className={`w-10 h-10 rounded-full bg-${item.color}/20 flex items-center justify-center flex-shrink-0`}>
                        <item.icon className={`w-5 h-5 text-${item.color}`} />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-1">{item.aspect}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              <img
                src={diapositiva3Img1}
                alt="Consumidores analizando productos y tomando decisiones"
                className="w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-primary/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_2.2s_forwards]">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Lightbulb className="w-6 h-6 text-chart-3" />
                    <h4 className="font-bold text-foreground">Ejemplos Prácticos</h4>
                  </div>
                  
                  <div className="space-y-3 text-sm">
                    {[
                      { icon: Eye, text: 'Si una persona ve muchos anuncios de perfumes', color: 'primary' },
                      { icon: Users, text: 'Si sus amigos lo recomiendan', color: 'chart-2' },
                      { icon: UserCircle, text: 'Si lo considera adecuado para su estilo de vida', color: 'chart-3' },
                    ].map((example, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-background/50 opacity-0" style={{ animation: `fadeInUp 0.5s ease-out ${2.4 + i * 0.1}s forwards` }}>
                        <example.icon className={`w-4 h-4 text-${example.color} flex-shrink-0 mt-0.5`} />
                        <span className="text-muted-foreground">{example.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: nuevo.txt - Definición de Factores de Compra
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 22,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4">
              Factores Informativos
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards] leading-relaxed">
              Se dividen en dos tipos de fuentes informativas que influyen de manera diferente en nuestras decisiones
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Sociales</h3>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Son aquellas que provienen de otras personas y se basan en experiencias reales.
                </p>
                
                <div className="space-y-3">
                  {[
                    { source: 'Amigos', desc: 'Recomendaciones basadas en experiencia personal', icon: Users },
                    { source: 'Familiares', desc: 'Consejos de personas cercanas y confiables', icon: Home },
                    { source: 'Compañeros', desc: 'Opiniones del entorno laboral o académico', icon: Network },
                    { source: 'Influencers', desc: 'Líderes de opinión en redes sociales', icon: Star },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-chart-2/10 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${1.4 + i * 0.1}s forwards` }}>
                      <div className="w-8 h-8 rounded-full bg-chart-2/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm mb-1">{item.source}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 transition-all duration-500 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4 mb-6 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Megaphone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Comerciales</h3>
              </div>

              <div className="space-y-4">
                <p className="text-lg text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  Buscan persuadir al consumidor con estrategias de marketing y promoción.
                </p>
                
                <div className="space-y-3">
                  {[
                    { source: 'Publicidad', desc: 'Anuncios en medios tradicionales y digitales', icon: Megaphone },
                    { source: 'Vendedores', desc: 'Personal de ventas y asesores comerciales', icon: UserCircle },
                    { source: 'Redes Sociales', desc: 'Contenido promocional de las marcas', icon: Smartphone },
                    { source: 'Promociones', desc: 'Descuentos, ofertas y catálogos', icon: DollarSign },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-primary/10 opacity-0" style={{ animation: `slideInRight 0.6s ease-out ${1.6 + i * 0.1}s forwards` }}>
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm mb-1">{item.source}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <img
              src={diapositiva4Img1}
              alt="Fuentes sociales de información - personas compartiendo experiencias"
              className="w-full rounded-xl shadow-lg object-cover h-48 opacity-0 animate-[slideInLeft_0.8s_ease-out_2.2s_forwards]"
            />
            <img
              src={diapositiva4Img2}
              alt="Fuentes comerciales - publicidad y marketing digital"
              className="w-full rounded-xl shadow-lg object-cover h-48 opacity-0 animate-[slideInRight_0.8s_ease-out_2.4s_forwards]"
            />
          </div>

          <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_2.6s_forwards]">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-chart-3/20 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-6 h-6 text-chart-3" />
              </div>
              <div>
                <p className="font-bold text-foreground mb-2 text-lg">Diferencia Clave</p>
                <p className="text-muted-foreground leading-relaxed">
                  Las <strong>fuentes sociales</strong> nos informan por experiencia y confianza, 
                  mientras que las <strong>fuentes comerciales</strong> nos motivan con estrategias 
                  de marketing y persuasión.
                </p>
              </div>
            </div>
          </Card>

          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: nuevo.txt - Factores Informativos
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 23,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-8 px-8">
          {/* Header */}
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Factores Sociales y de Grupo
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards] leading-relaxed">
              Moldean nuestra manera de pensar y de consumir a través de valores, creencias y estructuras sociales
            </p>
          </div>

          {/* Main content - 2 column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side - Cultura y Subcultura */}
            <div className="space-y-6">
              <Card className="p-6 space-y-4 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
                <div className="flex items-center gap-3 mb-4 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Cultura</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
                  Conjunto de valores, costumbres y creencias que compartimos como sociedad. 
                  Define qué es normal y aceptable en nuestro comportamiento de consumo.
                </p>

                <div className="relative opacity-0 animate-[scaleIn_0.6s_ease-out_1.5s_forwards]">
                  <div className="h-48 rounded-xl overflow-hidden bg-gray-50 shadow-lg">
                    <img
                      src={diapositiva5Img1}
                      alt="Representación cultural - tradiciones y costumbres"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 left-4 text-white">
                      <p className="font-bold text-sm mb-1">Tradiciones Culturales</p>
                      <p className="text-xs opacity-90">Valores compartidos</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 space-y-4 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.8s_forwards]">
                <div className="flex items-center gap-3 mb-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                  <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-chart-2" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Subcultura</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  Subgrupos con características propias dentro de la cultura general.
                </p>

                <div className="grid grid-cols-2 gap-2 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                  {['Jóvenes', 'Adultos Mayores', 'Urbanos', 'Rurales'].map((group, i) => (
                    <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-chart-2/10">
                      <div className="w-2 h-2 rounded-full bg-chart-2" />
                      <span className="text-sm text-foreground font-medium">{group}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right side - Clases Sociales */}
            <div className="space-y-6">
              <Card className="p-6 space-y-4 transition-all duration-500 opacity-0 animate-[slideInRight_0.8s_ease-out_1s_forwards]">
                <div className="flex items-center gap-3 mb-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.3s_forwards]">
                  <div className="w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-chart-3" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Clases Sociales</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
                  Influyen significativamente en el poder adquisitivo y el tipo de consumo. 
                  Se determinan por ingreso, ocupación y nivel educativo.
                </p>

                <div className="relative opacity-0 animate-[scaleIn_0.6s_ease-out_1.9s_forwards]">
                  <div className="h-64 rounded-xl overflow-hidden bg-gray-50 shadow-lg">
                    <img
                      src={diapositiva5Img2}
                      alt="Pirámide de clases sociales y patrones de consumo"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-3 left-4 text-white">
                      <p className="font-bold text-sm mb-1">Estratificación Social</p>
                      <p className="text-xs opacity-90">Niveles socioeconómicos</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 opacity-0 animate-[fadeIn_0.5s_ease-out_2.1s_forwards]">
                  {[
                    { factor: 'Ingreso', desc: 'Capacidad de compra y acceso a productos' },
                    { factor: 'Ocupación', desc: 'Estatus profesional y necesidades específicas' },
                    { factor: 'Educación', desc: 'Nivel de información y criterios de decisión' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-chart-3/10">
                      <div className="w-2 h-2 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-bold text-foreground text-sm mb-1">{item.factor}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Bottom insight */}
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-3/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_2.4s_forwards]">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-bold text-foreground mb-2 text-lg">Impacto en el Consumo</p>
                <p className="text-muted-foreground leading-relaxed">
                  Estos factores sociales determinan qué productos consideramos apropiados, deseables o necesarios. 
                  Influyen directamente en nuestras preferencias de marca, canales de compra preferidos y patrones de gasto habituales.
                </p>
              </div>
            </div>
          </Card>

          <div className="pt-4 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.7s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: nuevo.txt - Factores Sociales y de Grupo
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 24,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-6 px-6">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              Grupos de Referencia y Familia
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards] leading-relaxed">
              Los grupos más influyentes en nuestras decisiones de compra y patrones de consumo
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left side - Grupos de Referencia */}
            <div className="lg:col-span-7">
              <Card className="p-6 space-y-4 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards] h-full">
                <div className="flex items-center gap-3 mb-4 opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                  <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                    <Network className="w-6 h-6 text-chart-2" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Grupos de Referencia</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards] mb-4">
                  Personas o grupos que influyen en nuestras actitudes, valores o comportamientos.
                </p>
                
                <div className="space-y-2">
                  {[
                    { group: 'Amigos', desc: 'Influencia directa en decisiones cotidianas', icon: Users },
                    { group: 'Compañeros', desc: 'Presión social y tendencias grupales', icon: BookOpen },
                    { group: 'Personas Famosas', desc: 'Modelos a seguir e inspiración', icon: Star },
                    { group: 'Comunidades Online', desc: 'Influencia digital y redes sociales', icon: Smartphone },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-chart-2/10 opacity-0" style={{ animation: `slideInLeft 0.6s ease-out ${1.4 + i * 0.1}s forwards` }}>
                      <div className="w-6 h-6 rounded-full bg-chart-2/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-3 h-3 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground text-sm mb-1">{item.group}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right side - Familia */}
            <div className="lg:col-span-5 space-y-4">
              <Card className="p-5 bg-gradient-to-br from-primary/10 to-chart-3/10 border-0 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
                <div className="flex items-center gap-3 mb-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.1s_forwards]">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Home className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">La Familia</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed mb-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.4s_forwards]">
                  Gran influencia desde la infancia. Aprendemos qué comprar, qué marcas preferir y hábitos de consumo.
                </p>

                <div className="space-y-2 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                  {[
                    'Valores de consumo',
                    'Preferencias de marca',
                    'Hábitos de compra',
                    'Criterios de calidad'
                  ].map((aspect, i) => (
                    <div key={i} className="flex items-center gap-2 p-1.5 rounded bg-primary/10">
                      <CheckCircle className="w-3 h-3 text-primary flex-shrink-0" />
                      <span className="text-xs text-foreground">{aspect}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 opacity-0 animate-[slideInRight_0.8s_ease-out_1.2s_forwards]">
                <div className="flex items-center gap-3 mb-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.5s_forwards]">
                  <div className="w-10 h-10 rounded-full bg-chart-3/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-chart-3" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">Unidad Familiar</h3>
                </div>

                <p className="text-sm text-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
                  Personas que conviven en un hogar y comparten decisiones de compra. Influyen padres e hijos.
                </p>
              </Card>
            </div>
          </div>

          {/* Image section - larger container */}
          <div className="relative opacity-0 animate-[scaleIn_0.8s_ease-out_2.1s_forwards] max-w-5xl mx-auto">
            <div className="relative h-64 rounded-xl overflow-hidden bg-gray-50 shadow-lg">
              <img
                src={diapositiva6Img1}
                alt="Grupos de referencia y redes sociales influyendo en decisiones"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-6 text-white">
                <p className="font-bold text-lg mb-2">Influencia Digital</p>
                <p className="text-sm opacity-90">Redes sociales y comunidades online</p>
              </div>
            </div>
          </div>

          {/* Bottom insight - more compact */}
          <Card className="p-4 bg-gradient-to-br from-chart-4/10 to-primary/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_2.4s_forwards]">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-chart-4/20 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-4 h-4 text-chart-4" />
              </div>
              <div>
                <p className="font-bold text-foreground mb-1 text-sm">Impacto Conjunto</p>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Los grupos de referencia y la familia moldean nuestras preferencias de consumo. 
                  La familia establece las bases, los grupos adaptan y actualizan comportamientos.
                </p>
              </div>
            </div>
          </Card>

          <div className="pt-3 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.7s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: nuevo.txt - Grupos de Referencia y Familia
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 25,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          {/* Main content */}
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            {/* Hero section */}
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Conclusión</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Factores de Decisión de Compra
                </span>
              </h1>
              
              <p className="font-mono text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards] leading-relaxed">
                Comprender estos factores permite a las empresas crear estrategias más efectivas 
                y a los consumidores tomar decisiones más conscientes
              </p>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-20">
              {[
                {
                  icon: Info,
                  title: 'Factores Informativos',
                  desc: 'Fuentes sociales y comerciales que proporcionan información para la toma de decisiones',
                  color: 'chart-2',
                  image: ultimaImg1,
                  delay: '1s'
                },
                {
                  icon: Users,
                  title: 'Factores Sociales',
                  desc: 'Cultura, subcultura y clases sociales que moldean nuestros patrones de consumo',
                  color: 'chart-3',
                  image: ultimaImg2,
                  delay: '1.2s'
                },
                {
                  icon: Network,
                  title: 'Factores de Grupo',
                  desc: 'Grupos de referencia y familia que influyen directamente en nuestras decisiones',
                  color: 'primary',
                  image: ultimaImg3,
                  delay: '1.4s'
                },
              ].map((factor, i) => (
                <Card key={i} className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl backdrop-blur-sm opacity-0" style={{ animation: `slideInUp 0.8s ease-out ${factor.delay} forwards` }}>
                  <div className={`absolute inset-0 bg-gradient-to-br from-${factor.color}/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative p-8 space-y-6">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={factor.image}
                        alt={factor.title}
                        className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full bg-${factor.color}/10 flex items-center justify-center`}>
                          <factor.icon className={`w-5 h-5 text-${factor.color}`} />
                        </div>
                        <h3 className="font-serif text-xl font-bold text-foreground">{factor.title}</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {factor.desc}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Final insight */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-3/10 border-0 shadow-2xl backdrop-blur-sm max-w-5xl mx-auto opacity-0 animate-[scaleIn_0.8s_ease-out_1.8s_forwards]">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground mb-4 text-2xl">Reflexión Final</p>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    Ninguna decisión de compra es completamente individual. Todos estos factores 
                    interactúan de manera compleja para influir en nuestras elecciones. 
                    Reconocer su impacto nos ayuda a ser consumidores más conscientes y a las 
                    empresas a desarrollar estrategias más efectivas y éticas.
                  </p>
                </div>
              </div>
            </Card>

            {/* Bottom stats */}
            <div className="flex items-center justify-center gap-12 pt-8 opacity-0 animate-[fadeIn_0.8s_ease-out_2.2s_forwards]">
              {[
                { number: '6', label: 'Nuevas Diapositivas' },
                { number: '3', label: 'Tipos de Factores' },
                { number: '∞', label: 'Aplicaciones Prácticas' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-muted-foreground font-mono uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // NUEVOS SLIDES - Variables de Segmentación para Productos de Consumo Masivo
  {
    id: 19,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Animated background elements */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-primary/15 to-chart-2/15 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-chart-3/15 to-chart-4/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-chart-2/10 to-primary/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.8s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-gradient-to-r from-primary/20 to-chart-2/20 border border-primary/30 backdrop-blur-sm shadow-2xl">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-widest text-primary font-bold">Variables de Segmentación</span>
                <div className="w-3 h-3 rounded-full bg-chart-2 animate-pulse" style={{ animationDelay: '0.5s' }} />
              </div>
              
              <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="block mb-4">Segmentación de</span>
                <span className="block bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Consumo Masivo
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-5xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
                Cuatro dimensiones estratégicas para comprender y segmentar mercados de productos de consumo masivo
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
              {[
                {
                  icon: Users,
                  title: 'Demográfica',
                  subtitle: 'Características Poblacionales',
                  description: 'Edad, género, ingresos, educación, ocupación y estructura familiar',
                  color: 'primary',
                  gradient: 'from-primary/20 to-primary/5',
                  borderColor: 'border-primary/30',
                  delay: '0.8s',
                  examples: ['Millennials', 'Familias jóvenes', 'Profesionales']
                },
                {
                  icon: MapPin,
                  title: 'Geográfica',
                  subtitle: 'Ubicación y Territorio',
                  description: 'Región, clima, densidad poblacional, desarrollo urbano y cultural',
                  color: 'chart-2',
                  gradient: 'from-chart-2/20 to-chart-2/5',
                  borderColor: 'border-chart-2/30',
                  delay: '1.0s',
                  examples: ['Urbano vs Rural', 'Clima tropical', 'Regiones costeras']
                },
                {
                  icon: Brain,
                  title: 'Psicográfica',
                  subtitle: 'Estilo de Vida y Valores',
                  description: 'Personalidad, valores, actitudes, intereses y estilo de vida',
                  color: 'chart-3',
                  gradient: 'from-chart-3/20 to-chart-3/5',
                  borderColor: 'border-chart-3/30',
                  delay: '1.2s',
                  examples: ['Eco-conscientes', 'Aventureros', 'Tradicionalistas']
                },
                {
                  icon: ShoppingCart,
                  title: 'Comportamiento',
                  subtitle: 'Patrones de Compra',
                  description: 'Frecuencia, lealtad, beneficios buscados y ocasiones de uso',
                  color: 'chart-4',
                  gradient: 'from-chart-4/20 to-chart-4/5',
                  borderColor: 'border-chart-4/30',
                  delay: '1.4s',
                  examples: ['Compradores frecuentes', 'Sensibles al precio', 'Leales a marca']
                }
              ].map((variable, i) => (
                <Card key={i} className={`group relative overflow-hidden bg-gradient-to-br ${variable.gradient} border-2 ${variable.borderColor} shadow-2xl backdrop-blur-sm opacity-0 hover:scale-105 transition-all duration-700`}
                  style={{ animation: `slideInUp 0.8s ease-out ${variable.delay} forwards` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative p-8 space-y-6 h-full flex flex-col">
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${variable.color}/30 to-${variable.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                        <variable.icon className={`w-8 h-8 text-${variable.color}`} />
                      </div>
                    </div>
                    
                    <div className="flex-grow space-y-4">
                      <div>
                        <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{variable.title}</h3>
                        <p className={`text-sm font-semibold text-${variable.color} uppercase tracking-wider`}>{variable.subtitle}</p>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed text-sm">{variable.description}</p>
                      
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Ejemplos:</p>
                        <div className="flex flex-wrap gap-2">
                          {variable.examples.map((example, j) => (
                            <span key={j} className={`px-3 py-1 rounded-full bg-${variable.color}/10 text-${variable.color} text-xs font-medium border border-${variable.color}/20`}>
                              {example}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Bottom insight */}
            <div className="mt-16 opacity-0 animate-[fadeIn_0.8s_ease-out_1.8s_forwards]">
              <Card className="p-8 bg-gradient-to-br from-primary/10 via-chart-2/10 to-chart-3/10 border-0 shadow-2xl backdrop-blur-sm max-w-5xl mx-auto">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-chart-3/20 flex items-center justify-center flex-shrink-0">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Enfoque Integrado</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      La segmentación efectiva combina múltiples variables para crear perfiles de consumidor más precisos y estrategias de marketing más efectivas. 
                      Cada variable aporta una dimensión única que, en conjunto, revelan oportunidades de mercado específicas.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Source */}
            <div className="mt-12 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="text-sm text-muted-foreground font-mono">
                  Variables de Segmentación para Productos de Consumo Masivo
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 20,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Dynamic background */}
          <div className="absolute inset-0">
            <div className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-br from-primary/10 to-chart-2/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-tr from-chart-3/10 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <Users className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Segmentación Demográfica</span>
              </div>
              
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Variables Demográficas
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                Las características poblacionales más fundamentales que definen segmentos de mercado claros y medibles
              </p>
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Calendar,
                      title: 'Edad',
                      description: 'Generaciones con necesidades y comportamientos únicos',
                      examples: [
                        { label: 'Gen Z (18-25)', desc: 'Nativos digitales, sostenibilidad', color: 'primary' },
                        { label: 'Millennials (26-41)', desc: 'Experiencias, conveniencia', color: 'chart-2' },
                        { label: 'Gen X (42-57)', desc: 'Estabilidad, calidad', color: 'chart-3' },
                        { label: 'Baby Boomers (58+)', desc: 'Tradición, confianza', color: 'chart-4' }
                      ],
                      color: 'primary',
                      delay: '0.7s'
                    },
                    {
                      icon: DollarSign,
                      title: 'Ingresos',
                      description: 'Poder adquisitivo y patrones de gasto diferenciados',
                      examples: [
                        { label: 'Alto (>$100K)', desc: 'Premium, exclusividad', color: 'chart-4' },
                        { label: 'Medio-Alto ($60-100K)', desc: 'Calidad-precio', color: 'chart-3' },
                        { label: 'Medio ($30-60K)', desc: 'Valor, funcionalidad', color: 'chart-2' },
                        { label: 'Bajo (<$30K)', desc: 'Precio, necesidades básicas', color: 'primary' }
                      ],
                      color: 'chart-2',
                      delay: '0.9s'
                    },
                    {
                      icon: GraduationCap,
                      title: 'Educación',
                      description: 'Nivel educativo influye en preferencias y decisiones',
                      examples: [
                        { label: 'Postgrado', desc: 'Productos especializados', color: 'chart-4' },
                        { label: 'Universitaria', desc: 'Innovación, tecnología', color: 'chart-3' },
                        { label: 'Secundaria', desc: 'Marcas conocidas', color: 'chart-2' },
                        { label: 'Primaria', desc: 'Productos básicos', color: 'primary' }
                      ],
                      color: 'chart-3',
                      delay: '1.1s'
                    },
                    {
                      icon: Home,
                      title: 'Estructura Familiar',
                      description: 'Composición del hogar determina necesidades específicas',
                      examples: [
                        { label: 'Familia con niños', desc: 'Productos infantiles, seguridad', color: 'primary' },
                        { label: 'Pareja sin hijos', desc: 'Experiencias, lujo', color: 'chart-2' },
                        { label: 'Solteros', desc: 'Conveniencia, individual', color: 'chart-3' },
                        { label: 'Adultos mayores', desc: 'Salud, comodidad', color: 'chart-4' }
                      ],
                      color: 'chart-4',
                      delay: '1.3s'
                    }
                  ].map((variable, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-br from-${variable.color}/10 to-${variable.color}/5 border border-${variable.color}/20 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0`}
                      style={{ animation: `slideInLeft 0.8s ease-out ${variable.delay} forwards` }}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-xl bg-${variable.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <variable.icon className={`w-6 h-6 text-${variable.color}`} />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-foreground">{variable.title}</h3>
                            <p className="text-sm text-muted-foreground">{variable.description}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          {variable.examples.map((example, j) => (
                            <div key={j} className="flex items-center justify-between p-2 rounded-lg bg-background/50">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full bg-${example.color}`} />
                                <span className="text-sm font-medium text-foreground">{example.label}</span>
                              </div>
                              <span className="text-xs text-muted-foreground">{example.desc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right visual content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-chart-3/20 rounded-3xl blur-xl transform rotate-3" />
                  <img
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Diversidad demográfica en el mercado de consumo"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.6s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_1.5s_forwards]">
                  <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-1">73%</div>
                      <div className="text-xs text-muted-foreground">Decisiones basadas en edad</div>
                    </div>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border border-chart-2/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-2 mb-1">68%</div>
                      <div className="text-xs text-muted-foreground">Influencia de ingresos</div>
                    </div>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border border-chart-3/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-3 mb-1">61%</div>
                      <div className="text-xs text-muted-foreground">Impacto educativo</div>
                    </div>
                  </Card>
                  <Card className="p-4 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border border-chart-4/20">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-chart-4 mb-1">84%</div>
                      <div className="text-xs text-muted-foreground">Relevancia familiar</div>
                    </div>
                  </Card>
                </div>

                <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_1.8s_forwards]">
                  <div className="flex items-start gap-3">
                    <Target className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Ventaja Clave</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Las variables demográficas son fáciles de medir y proporcionan segmentos claros 
                        para estrategias de marketing dirigidas y desarrollo de productos específicos.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground font-mono">
                  Segmentación Demográfica - Productos de Consumo Masivo
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 21,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          {/* Animated background */}
          <div className="absolute inset-0">
            <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-chart-2/10 to-chart-3/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-tr from-primary/10 to-chart-4/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-gradient-to-r from-chart-3/8 to-chart-2/8 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-chart-2/10 border border-chart-2/20 backdrop-blur-sm">
                <MapPin className="w-4 h-4 text-chart-2" />
                <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Segmentación Geográfica</span>
              </div>
              
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-2 via-chart-3 to-primary bg-clip-text text-transparent">
                  Variables Geográficas
                </span>
              </h2>
              
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                La ubicación geográfica influye profundamente en preferencias, necesidades y comportamientos de consumo
              </p>
            </div>

            {/* Main content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left side - Geographic factors */}
              <div className="lg:col-span-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Globe,
                      title: 'Región Geográfica',
                      description: 'Diferencias culturales y económicas por zona',
                      factors: [
                        { name: 'Norte', characteristic: 'Industrial, urbano', preference: 'Tecnología, eficiencia', color: 'primary' },
                        { name: 'Sur', characteristic: 'Agrícola, tradicional', preference: 'Productos naturales', color: 'chart-2' },
                        { name: 'Costa', characteristic: 'Turístico, diverso', preference: 'Experiencias, lifestyle', color: 'chart-3' },
                        { name: 'Centro', characteristic: 'Comercial, dinámico', preference: 'Conveniencia, variedad', color: 'chart-4' }
                      ],
                      color: 'chart-2',
                      delay: '0.7s'
                    },
                    {
                      icon: Building2,
                      title: 'Densidad Poblacional',
                      description: 'Urbano vs rural determina acceso y preferencias',
                      factors: [
                        { name: 'Metropolitano', characteristic: '5M+ habitantes', preference: 'Premium, innovación', color: 'chart-4' },
                        { name: 'Urbano', characteristic: '100K-5M hab.', preference: 'Variedad, calidad', color: 'chart-3' },
                        { name: 'Suburbano', characteristic: '10K-100K hab.', preference: 'Familia, comodidad', color: 'chart-2' },
                        { name: 'Rural', characteristic: '<10K habitantes', preference: 'Básicos, durabilidad', color: 'primary' }
                      ],
                      color: 'chart-3',
                      delay: '0.9s'
                    },
                    {
                      icon: Thermometer,
                      title: 'Clima y Estacionalidad',
                      description: 'Condiciones climáticas afectan demanda de productos',
                      factors: [
                        { name: 'Tropical', characteristic: 'Calor constante', preference: 'Refrescantes, ligeros', color: 'chart-4' },
                        { name: 'Templado', characteristic: 'Estaciones marcadas', preference: 'Estacional, versátil', color: 'chart-3' },
                        { name: 'Frío', characteristic: 'Bajas temperaturas', preference: 'Calefacción, abrigo', color: 'chart-2' },
                        { name: 'Húmedo', characteristic: 'Alta humedad', preference: 'Deshumidificantes', color: 'primary' }
                      ],
                      color: 'chart-4',
                      delay: '1.1s'
                    },
                    {
                      icon: TrendingUp,
                      title: 'Desarrollo Económico',
                      description: 'Nivel de desarrollo regional influye en poder adquisitivo',
                      factors: [
                        { name: 'Desarrollado', characteristic: 'Alto PIB per cápita', preference: 'Lujo, sostenibilidad', color: 'chart-4' },
                        { name: 'En desarrollo', characteristic: 'Crecimiento medio', preference: 'Calidad-precio', color: 'chart-3' },
                        { name: 'Emergente', characteristic: 'Rápido crecimiento', preference: 'Aspiracional', color: 'chart-2' },
                        { name: 'Básico', characteristic: 'Economía primaria', preference: 'Necesidades básicas', color: 'primary' }
                      ],
                      color: 'primary',
                      delay: '1.3s'
                    }
                  ].map((variable, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-br from-${variable.color}/10 to-${variable.color}/5 border border-${variable.color}/20 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0`}
                      style={{ animation: `slideInLeft 0.8s ease-out ${variable.delay} forwards` }}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-xl bg-${variable.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <variable.icon className={`w-6 h-6 text-${variable.color}`} />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-foreground">{variable.title}</h3>
                            <p className="text-sm text-muted-foreground">{variable.description}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          {variable.factors.map((factor, j) => (
                            <div key={j} className="p-3 rounded-lg bg-background/50 border border-border/50">
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full bg-${factor.color}`} />
                                  <span className="text-sm font-medium text-foreground">{factor.name}</span>
                                </div>
                                <span className="text-xs text-muted-foreground">{factor.characteristic}</span>
                              </div>
                              <p className="text-xs text-muted-foreground ml-4">{factor.preference}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Right side - Visual content */}
              <div className="lg:col-span-4 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2/20 to-chart-3/20 rounded-3xl blur-xl transform -rotate-3" />
                  <img
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Diversidad geográfica y cultural en mercados globales"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.6s_forwards] hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-chart-3/10 border-0 opacity-0 animate-[scaleIn_0.7s_ease-out_1.5s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-chart-2" />
                      <h3 className="font-bold text-foreground">Ejemplos Prácticos</h3>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="p-3 rounded-lg bg-background/50">
                        <p className="text-foreground font-semibold mb-1">Bebidas:</p>
                        <p className="text-muted-foreground">Té caliente en climas fríos, bebidas isotónicas en zonas tropicales</p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/50">
                        <p className="text-foreground font-semibold mb-1">Ropa:</p>
                        <p className="text-muted-foreground">Abrigos en montaña, ropa ligera en costa, formal en ciudades</p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/50">
                        <p className="text-foreground font-semibold mb-1">Alimentos:</p>
                        <p className="text-muted-foreground">Especias en sur, productos orgánicos en zonas desarrolladas</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="grid grid-cols-2 gap-3 opacity-0 animate-[fadeIn_0.6s_ease-out_1.8s_forwards]">
                  <Card className="p-4 text-center bg-gradient-to-br from-primary/10 to-primary/5">
                    <div className="text-2xl font-bold text-primary mb-1">89%</div>
                    <div className="text-xs text-muted-foreground">Influencia climática</div>
                  </Card>
                  <Card className="p-4 text-center bg-gradient-to-br from-chart-3/10 to-chart-3/5">
                    <div className="text-2xl font-bold text-chart-3 mb-1">76%</div>
                    <div className="text-xs text-muted-foreground">Diferencias urbano-rural</div>
                  </Card>
                </div>

                <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 opacity-0 animate-[fadeInUp_0.6s_ease-out_2.1s_forwards]">
                  <div className="flex items-start gap-3">
                    <Globe className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Insight Clave</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        La geografía no solo determina qué productos se necesitan, sino también cómo, 
                        cuándo y dónde se compran, influyendo en canales de distribución y estrategias de precio.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Source */}
            <div className="mt-16 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_2.4s_forwards]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <p className="text-sm text-muted-foreground font-mono">
                  Segmentación Geográfica - Productos de Consumo Masivo
                </p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 23,
    content: (
      <Slide>
        <div className="h-full flex items-center justify-center relative overflow-hidden px-12">
          {/* Animated background elements */}
          <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-chart-3/20 to-chart-4/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-tr from-primary/15 to-chart-2/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-8xl mx-auto w-full">
            {/* Compact header */}
            <div className="text-center mb-12 opacity-0 animate-[fadeInDown_0.6s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-5 px-10 py-5 rounded-full bg-chart-3/10 border border-chart-3/20 backdrop-blur-sm mb-10">
                <Brain className="w-8 h-8 text-chart-3" />
                <span className="font-mono text-xl uppercase tracking-wider text-chart-3 font-bold">Variables Psicográficas</span>
              </div>
              
              <h2 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-8">
                <span className="bg-gradient-to-r from-chart-3 via-chart-4 to-primary bg-clip-text text-transparent">
                  Segmentación Psicográfica
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.5s_ease-out_0.4s_forwards]">
                Análisis profundo de personalidad, valores, actitudes y estilos de vida del consumidor
              </p>
            </div>

            {/* Main content - Horizontal layout maximizing space */}
            <div className="grid grid-cols-12 gap-8 items-center">
              {/* Left sidebar - Visual elements */}
              <div className="col-span-3 space-y-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-3/30 to-chart-4/30 rounded-2xl blur-xl transform rotate-3 group-hover:-rotate-3 transition-transform duration-500" />
                  <img
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Perfiles psicográficos"
                    className="relative w-full rounded-xl shadow-xl object-cover h-48 opacity-0 animate-[slideInLeft_0.7s_ease-out_0.6s_forwards] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <Card className="p-6 bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.2s_forwards]">
                  <div className="text-center space-y-3">
                    <Brain className="w-8 h-8 text-chart-3 mx-auto" />
                    <div className="text-2xl font-bold text-chart-3">92%</div>
                    <div className="text-xs text-muted-foreground">Precisión predictiva</div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.4s_forwards]">
                  <div className="text-center space-y-3">
                    <Heart className="w-8 h-8 text-primary mx-auto" />
                    <div className="text-2xl font-bold text-primary">3.2x</div>
                    <div className="text-xs text-muted-foreground">Mayor engagement</div>
                  </div>
                </Card>
              </div>

              {/* Center content - Main variables */}
              <div className="col-span-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: Heart,
                      title: 'Valores y Creencias',
                      desc: 'Principios que guían decisiones',
                      examples: ['Sostenibilidad', 'Tradición familiar', 'Innovación'],
                      color: 'chart-3',
                      delay: '0.8s'
                    },
                    {
                      icon: UserCircle,
                      title: 'Personalidad',
                      desc: 'Rasgos de carácter únicos',
                      examples: ['Extrovertidos', 'Aventureros', 'Conservadores'],
                      color: 'chart-4',
                      delay: '1s'
                    },
                    {
                      icon: Sparkles,
                      title: 'Estilo de Vida',
                      desc: 'Patrones de actividades e intereses',
                      examples: ['Fitness', 'Gourmet', 'Minimalista'],
                      color: 'primary',
                      delay: '1.2s'
                    },
                    {
                      icon: Zap,
                      title: 'Motivaciones',
                      desc: 'Impulsos internos de compra',
                      examples: ['Estatus', 'Seguridad', 'Pertenencia'],
                      color: 'chart-2',
                      delay: '1.4s'
                    }
                  ].map((item, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-br from-${item.color}/10 to-${item.color}/5 border border-${item.color}/20 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0 transform hover:scale-105`} style={{ animation: `slideInUp 0.6s ease-out ${item.delay} forwards` }}>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-${item.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <item.icon className={`w-5 h-5 text-${item.color}`} />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-foreground">{item.title}</h4>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          {item.examples.map((example, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${item.color}`} />
                              <span className="text-xs text-muted-foreground">{example}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Interactive case study */}
                <Card className="p-6 bg-gradient-to-r from-chart-3/10 via-chart-4/10 to-primary/10 border-0 shadow-xl opacity-0 animate-[fadeInUp_0.7s_ease-out_1.8s_forwards]">
                  <div className="flex items-start gap-4">
                    <Star className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1 animate-pulse" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Casos de Éxito</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Nike (superación), Apple (creatividad), Patagonia (eco-conciencia)
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right sidebar - Additional insights */}
              <div className="col-span-3 space-y-6">
                <Card className="p-6 bg-gradient-to-br from-chart-4/15 to-primary/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.6s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-chart-4" />
                      <p className="font-bold text-sm text-foreground">Metodologías</p>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-4" />
                        <span>Encuestas VALS</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-4" />
                        <span>Análisis redes sociales</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-4" />
                        <span>Estudios etnográficos</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-chart-2/15 to-chart-3/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.8s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-chart-2" />
                      <p className="font-bold text-sm text-foreground">Resultados</p>
                    </div>
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-chart-2">67%</div>
                        <div className="text-xs text-muted-foreground">↑ Engagement</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-chart-3">89%</div>
                        <div className="text-xs text-muted-foreground">↑ Lealtad marca</div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-primary/15 to-chart-4/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_2s_forwards]">
                  <div className="text-center space-y-3">
                    <Lightbulb className="w-6 h-6 text-primary mx-auto animate-pulse" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Conexiones emocionales profundas generan mayor lealtad que datos demográficos
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Compact source */}
            <div className="mt-8 pt-4 border-t border-border/30 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-3" />
                <p className="text-xs text-muted-foreground font-mono">Variables de Segmentación Psicográfica</p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slides de segmentación de mercados de consumo masivo
  {
    id: 20,
    content: (
      <Slide>
        <div className="h-full flex items-center justify-center relative overflow-hidden px-2">
          {/* Número de slide */}
          <SlideNumber number={20} />
          
          {/* Minimal background */}
          <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-chart-2/10 to-chart-3/10 rounded-full blur-2xl animate-pulse" />
          
          <div className="relative z-10 max-w-[98vw] mx-auto w-full">
            {/* Compact header */}
            <div className="text-center mb-8 opacity-0 animate-[fadeInDown_0.5s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-6 px-12 py-6 rounded-full bg-chart-2/10 border border-chart-2/20 mb-10">
                <MapPin className="w-10 h-10 text-chart-2" />
                <span className="font-mono text-2xl uppercase tracking-wider text-chart-2 font-bold">Variables Geográficas</span>
              </div>
              <h2 className="font-serif text-6xl md:text-8xl font-bold text-foreground">
                <span className="bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación Geográfica
                </span>
              </h2>
            </div>

            {/* Main visual grid - World map style */}
            <div className="grid grid-cols-12 gap-6 items-center">
              {/* Left sidebar - Climate indicators */}
              <div className="col-span-3 space-y-6">
                <Card className="p-10 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-0 text-center opacity-0 animate-[slideInLeft_0.6s_ease-out_0.6s_forwards]">
                  <Thermometer className="w-16 h-16 text-chart-2 mx-auto mb-6" />
                  <div className="text-4xl font-bold text-chart-2">🌡️</div>
                  <div className="text-lg text-muted-foreground">Clima</div>
                </Card>
                <Card className="p-10 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-0 text-center opacity-0 animate-[slideInLeft_0.6s_ease-out_0.8s_forwards]">
                  <Building2 className="w-16 h-16 text-chart-3 mx-auto mb-6" />
                  <div className="text-4xl font-bold text-chart-3">🏙️</div>
                  <div className="text-lg text-muted-foreground">Urbano</div>
                </Card>
              </div>

              {/* Center content - Interactive world regions */}
              <div className="col-span-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { region: '🌍 Europa', climate: 'Templado', products: ['Ropa estacional', 'Calefacción'], color: 'chart-2', population: '748M' },
                    { region: '🌏 Asia', climate: 'Variado', products: ['Arroz', 'Tecnología'], color: 'chart-3', population: '4.6B' },
                    { region: '🌎 América', climate: 'Diverso', products: ['Fast food', 'Automóviles'], color: 'primary', population: '1B' },
                    { region: '🌍 África', climate: 'Tropical', products: ['Móviles', 'Energía solar'], color: 'chart-4', population: '1.4B' }
                  ].map((region, i) => (
                    <Card key={i} className={`group p-10 bg-gradient-to-br from-${region.color}/10 to-${region.color}/5 border border-${region.color}/20 hover:shadow-lg transition-all duration-300 opacity-0`} style={{ animation: `slideInUp 0.5s ease-out ${0.8 + i * 0.1}s forwards` }}>
                      <div className="text-center space-y-8">
                        <div className="text-5xl">{region.region}</div>
                        <div>
                          <div className="text-2xl font-bold text-foreground">{region.population}</div>
                          <p className="text-xl text-muted-foreground">{region.climate}</p>
                        </div>
                        <div className="space-y-4">
                          {region.products.map((product, j) => (
                            <div key={j} className="text-lg text-muted-foreground bg-background/50 rounded px-6 py-4">
                              {product}
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Geographic distribution chart */}
                <Card className="p-6 bg-gradient-to-r from-chart-2/5 via-chart-3/5 to-primary/5 border-0 opacity-0 animate-[fadeInUp_0.6s_ease-out_1.4s_forwards]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Globe className="w-8 h-8 text-chart-2" />
                      <div>
                        <p className="font-bold text-foreground">Distribución Global</p>
                        <p className="text-sm text-muted-foreground">Mercados por región</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      {[
                        { label: 'Urbano', value: '68%', color: 'chart-3' },
                        { label: 'Rural', value: '32%', color: 'chart-2' },
                        { label: 'Costero', value: '45%', color: 'primary' },
                        { label: 'Interior', value: '55%', color: 'chart-4' }
                      ].map((stat, i) => (
                        <div key={i} className="text-center">
                          <div className={`text-lg font-bold text-${stat.color}`}>{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right sidebar - Success metrics */}
              <div className="col-span-2 space-y-4">
                <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-0 text-center opacity-0 animate-[slideInRight_0.6s_ease-out_1.6s_forwards]">
                  <Star className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-lg font-bold text-primary">78%</div>
                  <div className="text-xs text-muted-foreground">Relevancia</div>
                </Card>
                <Card className="p-4 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-0 text-center opacity-0 animate-[slideInRight_0.6s_ease-out_1.8s_forwards]">
                  <TrendingUp className="w-6 h-6 text-chart-4 mx-auto mb-2" />
                  <div className="text-lg font-bold text-chart-4">45%</div>
                  <div className="text-xs text-muted-foreground">↓ Costos</div>
                </Card>
              </div>
            </div>

            {/* Compact source */}
            <div className="mt-6 pt-3 border-t border-border/30 opacity-0 animate-[fadeIn_0.5s_ease-out_2s_forwards]">
              <div className="flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-chart-2" />
                <p className="text-xs text-muted-foreground font-mono">Variables Geográficas</p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 21,
    content: (
      <Slide>
        <div className="h-full flex items-center justify-center relative overflow-hidden px-2">
          {/* Número de slide */}
          <SlideNumber number={21} />
          
          {/* Animated background elements */}
          <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-chart-2/20 to-chart-3/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-tr from-primary/15 to-chart-4/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-[98vw] mx-auto w-full">
            {/* Compact header */}
            <div className="text-center mb-12 opacity-0 animate-[fadeInDown_0.6s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-6 px-12 py-6 rounded-full bg-chart-2/10 border border-chart-2/20 backdrop-blur-sm mb-10">
                <MapPin className="w-10 h-10 text-chart-2" />
                <span className="font-mono text-2xl uppercase tracking-wider text-chart-4 font-bold">Variables Comportamentales</span>
              </div>
              
              <h2 className="font-serif text-7xl md:text-9xl font-bold text-foreground mb-10">
                <span className="bg-gradient-to-r from-chart-4 via-primary to-chart-2 bg-clip-text text-transparent">
                  Segmentación Comportamental
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.5s_ease-out_0.4s_forwards]">
                División estratégica del mercado basada en ubicación, clima y características regionales
              </p>
            </div>

            {/* Main content - Horizontal layout maximizing space */}
            <div className="grid grid-cols-12 gap-8 items-center">
              {/* Left sidebar - Visual elements */}
              <div className="col-span-3 space-y-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-2/30 to-chart-3/30 rounded-2xl blur-xl transform rotate-3 group-hover:-rotate-3 transition-transform duration-500" />
                  <img
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Análisis psicográfico"
                    className="relative w-full rounded-xl shadow-xl object-cover h-48 opacity-0 animate-[slideInLeft_0.7s_ease-out_0.6s_forwards] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <Card className="p-8 bg-gradient-to-br from-chart-2/10 to-chart-3/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.2s_forwards]">
                  <div className="text-center space-y-4">
                    <Brain className="w-12 h-12 text-chart-2 mx-auto" />
                    <div className="text-3xl font-bold text-chart-2">85%</div>
                    <div className="text-base text-muted-foreground">Precisión emocional</div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-4/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.4s_forwards]">
                  <div className="text-center space-y-4">
                    <Heart className="w-12 h-12 text-primary mx-auto" />
                    <div className="text-3xl font-bold text-primary">92%</div>
                    <div className="text-base text-muted-foreground">Conexión marca</div>
                  </div>
                </Card>
              </div>

              {/* Center content - Main variables */}
              <div className="col-span-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: Globe,
                      title: 'Región/País',
                      desc: 'Adaptación cultural y regulatoria',
                      examples: ['Productos locales', 'Normativas específicas', 'Poder adquisitivo'],
                      color: 'chart-2',
                      delay: '0.8s'
                    },
                    {
                      icon: Building2,
                      title: 'Densidad Poblacional',
                      desc: 'Urbano vs rural, metropolitano',
                      examples: ['Conveniencia urbana', 'Productos rurales', 'Servicios premium'],
                      color: 'chart-3',
                      delay: '1s'
                    },
                    {
                      icon: Thermometer,
                      title: 'Clima',
                      desc: 'Condiciones climáticas específicas',
                      examples: ['Ropa estacional', 'Protección solar', 'Calefacción'],
                      color: 'primary',
                      delay: '1.2s'
                    },
                    {
                      icon: Network,
                      title: 'Tamaño Ciudad',
                      desc: 'Desarrollo urbano y población',
                      examples: ['Megaciudades', 'Ciudades medianas', 'Pueblos pequeños'],
                      color: 'chart-4',
                      delay: '1.4s'
                    }
                  ].map((item, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-br from-${item.color}/10 to-${item.color}/5 border border-${item.color}/20 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0 transform hover:scale-105`} style={{ animation: `slideInUp 0.6s ease-out ${item.delay} forwards` }}>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-${item.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <item.icon className={`w-5 h-5 text-${item.color}`} />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-foreground">{item.title}</h4>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          {item.examples.map((example, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${item.color}`} />
                              <span className="text-xs text-muted-foreground">{example}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Interactive case study */}
                <Card className="p-6 bg-gradient-to-r from-chart-2/10 via-chart-3/10 to-primary/10 border-0 shadow-xl opacity-0 animate-[fadeInUp_0.7s_ease-out_1.8s_forwards]">
                  <div className="flex items-start gap-4">
                    <Star className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1 animate-pulse" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Caso McDonald's</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Adapta menús por región: McRice (Filipinas), Maharaja Mac (India), Samurai Pork Burger (Tailandia)
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right sidebar - Additional insights */}
              <div className="col-span-3 space-y-6">
                <Card className="p-6 bg-gradient-to-br from-chart-3/15 to-chart-4/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.6s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-chart-3" />
                      <p className="font-bold text-sm text-foreground">Beneficios Clave</p>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-3" />
                        <span>Relevancia local</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-3" />
                        <span>Optimización logística</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-3" />
                        <span>Adaptación cultural</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-primary/15 to-chart-2/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.8s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      <p className="font-bold text-sm text-foreground">Métricas</p>
                    </div>
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">45%</div>
                        <div className="text-xs text-muted-foreground">↓ Costos logísticos</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-chart-2">67%</div>
                        <div className="text-xs text-muted-foreground">↑ Satisfacción local</div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-chart-4/15 to-primary/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_2s_forwards]">
                  <div className="text-center space-y-3">
                    <Lightbulb className="w-6 h-6 text-chart-4 mx-auto animate-pulse" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      La geografía determina no solo qué productos, sino cómo y dónde se venden
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Compact source */}
            <div className="mt-8 pt-4 border-t border-border/30 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <p className="text-xs text-muted-foreground font-mono">Variables de Segmentación Geográfica</p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 22,
    content: (
      <Slide>
        <div className="h-full flex items-center justify-center relative overflow-hidden px-2">
          {/* Número de slide */}
          <SlideNumber number={22} />
          
          {/* Animated background elements */}
          <div className="absolute top-20 right-20 w-80 h-80 bg-gradient-to-br from-chart-4/20 to-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-tr from-chart-2/15 to-chart-3/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          <div className="relative z-10 max-w-[98vw] mx-auto w-full">
            {/* Compact header */}
            <div className="text-center mb-12 opacity-0 animate-[fadeInDown_0.6s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-6 px-14 py-7 rounded-full bg-chart-4/10 border border-chart-4/20 backdrop-blur-sm mb-12">
                <ShoppingCart className="w-12 h-12 text-chart-4" />
                <span className="font-mono text-3xl uppercase tracking-wider text-chart-4 font-bold">Variables Comportamentales</span>
              </div>
              
              <h2 className="font-serif text-7xl md:text-9xl font-bold text-foreground mb-10">
                <span className="bg-gradient-to-r from-chart-4 via-primary to-chart-2 bg-clip-text text-transparent">
                  Segmentación Comportamental
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.5s_ease-out_0.4s_forwards]">
                Análisis de patrones de compra, uso del producto, lealtad y respuesta a estímulos
              </p>
            </div>

            {/* Main content - Horizontal layout maximizing space */}
            <div className="grid grid-cols-12 gap-8 items-center">
              {/* Left sidebar - Visual elements */}
              <div className="col-span-3 space-y-8">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-chart-4/30 to-primary/30 rounded-2xl blur-xl transform rotate-3 group-hover:-rotate-3 transition-transform duration-500" />
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Análisis comportamental"
                    className="relative w-full rounded-xl shadow-xl object-cover h-56 opacity-0 animate-[slideInLeft_0.7s_ease-out_0.6s_forwards] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <Card className="p-8 bg-gradient-to-br from-chart-4/10 to-primary/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.2s_forwards]">
                  <div className="text-center space-y-4">
                    <BarChart3 className="w-12 h-12 text-chart-4 mx-auto" />
                    <div className="text-3xl font-bold text-chart-4">89%</div>
                    <div className="text-base text-muted-foreground">Precisión predictiva</div>
                  </div>
                </Card>

                <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.4s_forwards]">
                  <div className="text-center space-y-4">
                    <TrendingUp className="w-12 h-12 text-primary mx-auto" />
                    <div className="text-3xl font-bold text-primary">3.2x</div>
                    <div className="text-base text-muted-foreground">ROI campañas</div>
                  </div>
                </Card>
              </div>

              {/* Center content - Main variables */}
              <div className="col-span-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      icon: ShoppingCart,
                      title: 'Frecuencia de Compra',
                      desc: 'Regularidad y timing de compras',
                      examples: ['Frecuentes', 'Ocasionales', 'Estacionales'],
                      color: 'chart-4',
                      delay: '0.8s'
                    },
                    {
                      icon: Heart,
                      title: 'Lealtad a la Marca',
                      desc: 'Nivel de fidelidad y compromiso',
                      examples: ['Leales absolutos', 'Divididos', 'Cambiantes'],
                      color: 'primary',
                      delay: '1s'
                    },
                    {
                      icon: Target,
                      title: 'Beneficios Buscados',
                      desc: 'Ventajas específicas deseadas',
                      examples: ['Calidad', 'Precio', 'Conveniencia'],
                      color: 'chart-2',
                      delay: '1.2s'
                    },
                    {
                      icon: TrendingUp,
                      title: 'Etapa del Usuario',
                      desc: 'Relación actual con el producto',
                      examples: ['No usuarios', 'Potenciales', 'Regulares'],
                      color: 'chart-3',
                      delay: '1.4s'
                    }
                  ].map((item, i) => (
                    <Card key={i} className={`group p-6 bg-gradient-to-br from-${item.color}/10 to-${item.color}/5 border border-${item.color}/20 shadow-lg hover:shadow-xl transition-all duration-500 opacity-0 transform hover:scale-105`} style={{ animation: `slideInUp 0.6s ease-out ${item.delay} forwards` }}>
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg bg-${item.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                            <item.icon className={`w-5 h-5 text-${item.color}`} />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-foreground">{item.title}</h4>
                            <p className="text-xs text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          {item.examples.map((example, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <div className={`w-1.5 h-1.5 rounded-full bg-${item.color}`} />
                              <span className="text-xs text-muted-foreground">{example}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Interactive case study */}
                <Card className="p-6 bg-gradient-to-r from-chart-4/10 via-primary/10 to-chart-2/10 border-0 shadow-xl opacity-0 animate-[fadeInUp_0.7s_ease-out_1.8s_forwards]">
                  <div className="flex items-start gap-4">
                    <Star className="w-6 h-6 text-chart-4 flex-shrink-0 mt-1 animate-pulse" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Implementación Práctica</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Combinar CRM, analytics web y programas de lealtad para perfiles dinámicos
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right sidebar - Additional insights */}
              <div className="col-span-3 space-y-6">
                <Card className="p-6 bg-gradient-to-br from-chart-2/15 to-chart-3/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.6s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-chart-2" />
                      <p className="font-bold text-sm text-foreground">Fuentes de Datos</p>
                    </div>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-2" />
                        <span>Historial de compras</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-2" />
                        <span>Navegación web</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-chart-2" />
                        <span>Programas lealtad</span>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-primary/15 to-chart-4/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_1.8s_forwards]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      <p className="font-bold text-sm text-foreground">Beneficios</p>
                    </div>
                    <div className="space-y-3">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">↓ 45%</div>
                        <div className="text-xs text-muted-foreground">Churn rate</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-chart-4">↑ 78%</div>
                        <div className="text-xs text-muted-foreground">Conversiones</div>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-chart-3/15 to-chart-2/15 border-0 shadow-lg opacity-0 animate-[slideInRight_0.7s_ease-out_2s_forwards]">
                  <div className="text-center space-y-3">
                    <Lightbulb className="w-6 h-6 text-chart-3 mx-auto animate-pulse" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Predice comportamientos futuros y personaliza experiencias en tiempo real
                    </p>
                  </div>
                </Card>
              </div>
            </div>

            {/* Compact source */}
            <div className="mt-8 pt-4 border-t border-border/30 opacity-0 animate-[fadeIn_0.5s_ease-out_2.2s_forwards]">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-chart-4" />
                <p className="text-xs text-muted-foreground font-mono">Variables de Segmentación Comportamental</p>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },
  // Slide 23 - Interactivo con QR
  {
    id: 23,
    content: (
      <Slide>
        <div className="relative">
          {/* Número de slide */}
          <SlideNumber number={23} />
          
          <InteractiveQRSlide />
        </div>
      </Slide>
    ),
  },
];
