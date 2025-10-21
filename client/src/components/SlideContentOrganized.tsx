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
              <span>Mínimo 4 caracteres</span>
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
    </div>
  );
};

export const slides = [
  // EXPOSITOR 1 - Slides 1-6
  {
    id: 1,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          <SlideNumber number={1} />
          
          {/* Background gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          {/* Main content */}
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            {/* Hero section */}
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Expositor 1</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercado
                </span>
              </h1>
              
              <p className="font-mono text-xl md:text-2xl text-muted-foreground uppercase tracking-wider max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
                ¿Alguna vez se han preguntado por qué preferimos una marca sobre otra, o qué nos lleva a elegir un producto?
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
                      alt="Factores de decisión de compra"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.3s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Brain className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-foreground">Factores de Decisión</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
                      Comprenderemos los elementos que influyen en nuestras decisiones de compra y cómo las empresas pueden aprovecharlos.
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
                      alt="Influencia social en el comportamiento del consumidor"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.5s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                      <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                        <Users className="w-7 h-7 text-chart-2" />
                      </div>
                      <h3 className="font-serif text-3xl font-bold text-foreground">Influencia Social</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                      Exploraremos cómo los grupos sociales, la familia y la cultura moldean nuestras preferencias de consumo.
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

  // Slide 2 - Factores que influyen en el proceso de decisión de compra
  {
    id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
          <SlideNumber number={2} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-chart-2" />
              <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Expositor 1</span>
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Factores que influyen en el proceso de decisión de compra
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Se clasifican en tres tipos principales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Info,
                title: 'Factores Informativos',
                desc: 'Fuentes de información que influyen en la decisión',
                color: 'primary',
                delay: '0.6s'
              },
              {
                icon: Users,
                title: 'Factores Sociales',
                desc: 'Influencia de la sociedad y cultura',
                color: 'chart-2',
                delay: '0.8s'
              },
              {
                icon: Network,
                title: 'Factores de Grupo',
                desc: 'Impacto de grupos de referencia y familia',
                color: 'chart-3',
                delay: '1.0s'
              }
            ].map((factor, i) => (
              <Card key={i} className="p-8 text-center space-y-6 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${factor.delay} forwards` }}>
                <div className={`w-20 h-20 rounded-full bg-${factor.color}/10 flex items-center justify-center mx-auto`}>
                  <factor.icon className={`w-10 h-10 text-${factor.color}`} />
                </div>
                <div>
                  <h3 className="font-bold text-2xl text-foreground mb-3">{factor.title}</h3>
                  <p className="text-muted-foreground">{factor.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 3 - ¿Qué son los Factores de compra?
  {
    id: 3,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={3} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
              ¿Qué son los Factores de compra?
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Son todos los elementos que afectan la forma en que el consumidor piensa, siente y actúa antes de comprar un producto.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-4">Ejemplos de Factores:</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                        <p className="text-muted-foreground">Si una persona ve muchos anuncios de perfumes</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-2 mt-2" />
                        <p className="text-muted-foreground">Si sus amigos lo recomiendan</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-3 mt-2" />
                        <p className="text-muted-foreground">Si lo considera adecuado para su estilo de vida</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <img
                src={socialMedia}
                alt="Factores que influyen en las decisiones de compra"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 4 - Factores informativos
  {
    id: 4,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={4} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
              Factores Informativos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Estos se dividen en dos tipos de fuentes informativas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Sociales</h3>
              </div>
              
              <img
                src={friendsGroup}
                alt="Fuentes sociales de información"
                className="w-full h-48 object-cover rounded-xl"
              />
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Son aquellas que provienen de otras personas: amigos, familiares, compañeros o incluso influencers.
              </p>
            </Card>

            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <Megaphone className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Comerciales</h3>
              </div>
              
              <img
                src={businessMeeting}
                alt="Fuentes comerciales de información"
                className="w-full h-48 object-cover rounded-xl"
              />
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aquí entra la publicidad, los vendedores, las redes sociales de las marcas, los catálogos o las promociones.
              </p>
            </Card>
          </div>

          <Card className="max-w-4xl mx-auto p-6 bg-gradient-to-r from-primary/10 to-chart-2/10 border-0 opacity-0 animate-[fadeInUp_0.8s_ease-out_1.2s_forwards]">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">Diferencia Clave:</h4>
                <p className="text-muted-foreground">
                  Las fuentes sociales nos informan por experiencia, mientras que las comerciales nos motivan con estrategias de marketing.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },

  // Slide 5 - Factores sociales y de grupo
  {
    id: 5,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={5} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
              Factores Sociales y de Grupo
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Moldean nuestra manera de pensar y de consumir
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Globe,
                title: 'Cultura',
                desc: 'Es el conjunto de valores, costumbres y creencias que compartimos como sociedad. La cultura nos dice qué es normal y qué no.',
                color: 'primary',
                delay: '0.6s'
              },
              {
                icon: Users,
                title: 'Subcultura',
                desc: 'Dentro de una cultura existen subgrupos más pequeños con características propias, como los jóvenes, los adultos mayores, o incluso comunidades urbanas o rurales.',
                color: 'chart-2',
                delay: '0.8s'
              },
              {
                icon: TrendingUp,
                title: 'Clases Sociales',
                desc: 'También influyen en el poder adquisitivo y el tipo de consumo. (Ingreso, ocupación, educación)',
                color: 'chart-3',
                delay: '1.0s'
              }
            ].map((factor, i) => (
              <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${factor.delay} forwards` }}>
                <div className={`w-16 h-16 rounded-full bg-${factor.color}/10 flex items-center justify-center mx-auto`}>
                  <factor.icon className={`w-8 h-8 text-${factor.color}`} />
                </div>
                <h3 className="font-bold text-xl text-foreground text-center">{factor.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed">{factor.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 6 - Grupos de referencia y familia
  {
    id: 6,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={6} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Grupos de Referencia y Familia
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Network className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Grupos de Referencia</h3>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Son las personas o grupos que influyen en nuestras actitudes, valores o comportamientos. Por ejemplo, nuestros amigos, compañeros de clase o incluso personas famosas que admiramos.
              </p>
              
              <img
                src={friendsGroup}
                alt="Grupos de referencia"
                className="w-full h-48 object-cover rounded-xl"
              />
            </Card>

            <div className="space-y-6">
              <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                    <Home className="w-8 h-8 text-chart-2" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">La Familia</h3>
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Tiene una gran influencia en nuestras decisiones. Desde pequeños aprendemos qué comprar, qué marcas preferir y qué hábitos de consumo tener.
                </p>
              </Card>

              <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_1.0s_forwards]">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center">
                    <Users className="w-8 h-8 text-chart-3" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">Unidad Familiar</h3>
                </div>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Se refiere a las personas que conviven en un mismo hogar y comparten decisiones de compra. Aquí influyen tanto los padres como los hijos.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 2 - Slide 7
  {
    id: 7,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={7} />
          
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
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Expositor 2</span>
                  </div>
                  
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                    <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                      Variables para Segmentar un Mercado Industrial
                    </span>
                  </h2>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    En los mercados industriales o empresariales, la segmentación consiste en dividir a las empresas compradoras en grupos con características y necesidades similares.
                  </p>
                </div>

                {/* Variable cards */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { 
                      icon: MapPin, 
                      label: 'Ubicación Geográfica', 
                      desc: 'Lugar donde están las empresas. Influye en costos de transporte, logística y diferencias culturales',
                      color: 'chart-2', 
                      delay: '0.5s' 
                    },
                    { 
                      icon: Building2, 
                      label: 'Tipo de Organización', 
                      desc: 'Sector al que pertenece: manufactura, educación, salud o gobierno',
                      color: 'chart-3', 
                      delay: '0.6s' 
                    },
                    { 
                      icon: TrendingUp, 
                      label: 'Tamaño de Organización', 
                      desc: 'Medido por empleados, ventas o capacidad productiva',
                      color: 'primary', 
                      delay: '0.7s' 
                    },
                    { 
                      icon: Target, 
                      label: 'Uso del Producto', 
                      desc: 'Consumo interno, reventa o proceso productivo',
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
                    alt="Segmentación de mercado industrial"
                    className="relative w-full rounded-2xl shadow-2xl object-cover h-80 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards] transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4 opacity-0 animate-[fadeIn_0.6s_ease-out_0.9s_forwards]">
                  <div className="relative">
                    <img
                      src={smallVsLarge}
                      alt="Tamaño de empresas"
                      className="w-full rounded-xl shadow-lg object-cover h-32 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
                    <div className="absolute bottom-2 left-2 text-white text-xs font-semibold">Tamaño</div>
                  </div>
                  <div className="relative">
                    <img
                      src={productUsage}
                      alt="Uso de productos"
                      className="w-full rounded-xl shadow-lg object-cover h-32 hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-xl" />
                    <div className="absolute bottom-2 left-2 text-white text-xs font-semibold">Uso</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="mt-12 pt-6 border-t border-border/50 opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
              <Card className="p-6 bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground mb-2">En Resumen:</h4>
                    <p className="text-muted-foreground">
                      Estas variables ayudan a las empresas a entender mejor a sus clientes, adaptar sus estrategias y ofrecer productos o servicios más adecuados a cada segmento del mercado empresarial.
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

  // EXPOSITOR 3 - Slides 8-9
  {
    id: 8,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={8} />
          
          {/* Background elements */}
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-primary/10 to-chart-3/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-gradient-to-tr from-chart-2/10 to-chart-4/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-8 mb-16 opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <Brain className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Expositor 3</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Factores Psicológicos en la Segmentación
                </span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed opacity-0 animate-[fadeIn_0.6s_ease-out_0.5s_forwards]">
                Los factores psicológicos son fundamentales para comprender por qué los consumidores compran, cómo piensan y qué los impulsa a actuar en el mercado.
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
                        Cada persona reacciona de manera distinta ante los estímulos del mercado, influenciada por sus experiencias, personalidad y contexto social.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right side - Content and factors */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.9s_forwards]">
                  <p className="text-lg text-foreground leading-relaxed">
                    Estos factores ayudan a las empresas a crear estrategias más efectivas para atraer y fidelizar clientes, conectando emocionalmente con cada segmento específico.
                  </p>
                  
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-chart-3/10 border border-primary/20">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-2">Importancia Estratégica:</p>
                        <p className="text-muted-foreground leading-relaxed">
                          Conocer estos factores permite crear estrategias más efectivas, conectar emocionalmente con el cliente y aumentar su fidelidad hacia la marca.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 9 - Los 5 elementos principales
  {
    id: 9,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={9} />
          
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Cinco Elementos Principales
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {[
              {
                icon: Zap,
                title: 'Motivación',
                desc: 'Impulso interno que mueve al consumidor a satisfacer una necesidad.',
                example: 'Comprar ropa deportiva para verse bien o sentirse saludable.',
                color: 'primary',
                delay: '0.6s'
              },
              {
                icon: Eye,
                title: 'Percepción',
                desc: 'Forma en que las personas interpretan los estímulos del mercado.',
                example: 'Un empaque o color puede influir en cómo se percibe la calidad.',
                color: 'chart-2',
                delay: '0.8s'
              },
              {
                icon: BookOpen,
                title: 'Aprendizaje',
                desc: 'Cambio de comportamiento basado en la experiencia con una marca.',
                example: 'Si una compra fue positiva, se repite.',
                color: 'chart-3',
                delay: '1.0s'
              },
              {
                icon: UserCircle,
                title: 'Personalidad',
                desc: 'Rasgos que determinan cómo actúa y elige el consumidor.',
                example: 'Marcas dinámicas para personas activas, discretas para personas tranquilas.',
                color: 'chart-4',
                delay: '1.2s'
              },
              {
                icon: Heart,
                title: 'Actitud',
                desc: 'Predisposición positiva o negativa hacia un producto o marca.',
                example: 'Se forma por experiencias, creencias y emociones.',
                color: 'primary',
                delay: '1.4s'
              }
            ].map((element, i) => (
              <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${element.delay} forwards` }}>
                <div className={`w-16 h-16 rounded-full bg-${element.color}/10 flex items-center justify-center mx-auto`}>
                  <element.icon className={`w-8 h-8 text-${element.color}`} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-xl text-foreground mb-2">{element.title}</h3>
                  <p className="text-muted-foreground mb-3">{element.desc}</p>
                  <div className="p-3 bg-accent/30 rounded-lg">
                    <p className="text-sm text-muted-foreground italic">Ejemplo: {element.example}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="max-w-4xl mx-auto p-6 bg-gradient-to-r from-primary/10 to-chart-3/10 border-0 opacity-0 animate-[fadeInUp_0.8s_ease-out_1.8s_forwards]">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">Conclusión:</h4>
                <p className="text-muted-foreground">
                  Conocer estos factores permite crear estrategias más efectivas, conectar emocionalmente con el cliente y aumentar su fidelidad.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 4 - Slides 10-14 (Factores Situacionales)
  {
    id: 10,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          <SlideNumber number={10} />
          <div className="absolute inset-0 bg-gradient-to-br from-chart-4/5 via-transparent to-primary/5" />
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-chart-4/10 border border-chart-4/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <Zap className="w-4 h-4 text-chart-4 animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-chart-4 font-semibold">Expositor 4</span>
              </div>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-4 via-primary to-chart-2 bg-clip-text text-transparent">Factores Situacionales</span>
              </h1>
              <p className="font-mono text-xl md:text-2xl text-muted-foreground uppercase tracking-wider max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
                Cuándo, dónde, por qué y cómo compran las personas
              </p>
            </div>
            <Card className="max-w-4xl mx-auto p-8 bg-gradient-to-r from-chart-4/10 to-primary/10 border-0 opacity-0 animate-[slideInUp_0.8s_ease-out_1s_forwards]">
              <p className="text-lg text-muted-foreground leading-relaxed">
                El proceso de decisión de compra no solo depende de los gustos o la personalidad del consumidor, sino también del contexto en el que se realiza la compra. A este conjunto de influencias externas se le llama factores situacionales.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 11 - Las cuatro dimensiones
  {
    id: 11,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={11} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Las Cuatro Dimensiones</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Estos factores explican cuándo, dónde, por qué y cómo compran las personas
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Calendar, title: 'Cuándo', desc: 'Hora, día, temporada', color: 'chart-4', delay: '0.6s' },
              { icon: MapPin, title: 'Dónde', desc: 'Tienda física u online', color: 'primary', delay: '0.8s' },
              { icon: Target, title: 'Por Qué', desc: 'Motivación de compra', color: 'chart-2', delay: '1.0s' },
              { icon: ShoppingCart, title: 'Cómo', desc: 'Solo o acompañado', color: 'chart-3', delay: '1.2s' }
            ].map((dimension, i) => (
              <Card key={i} className="p-6 text-center space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${dimension.delay} forwards` }}>
                <div className={`w-16 h-16 rounded-full bg-${dimension.color}/10 flex items-center justify-center mx-auto`}>
                  <dimension.icon className={`w-8 h-8 text-${dimension.color}`} />
                </div>
                <h3 className="font-bold text-lg text-foreground">{dimension.title}</h3>
                <p className="text-muted-foreground text-sm">{dimension.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 12 - Segmentación de mercado concepto
  {
    id: 12,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={12} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Segmentación de Mercado</h2>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-muted-foreground mb-8">Concepto</h3>
          </div>
          <div className="max-w-5xl mx-auto">
            <Card className="p-10 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0 opacity-0 animate-[slideInUp_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-xl text-foreground leading-relaxed">
                    La segmentación de mercado es el proceso mediante el cual una empresa divide el mercado total en grupos más pequeños de consumidores que tienen características, necesidades o comportamientos similares.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 13 - Ventajas y desventajas
  {
    id: 13,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={13} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Ventajas y Desventajas</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Ventajas</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Mejor conocimiento del cliente</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Estrategias de marketing más efectivas</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Mayor satisfacción del cliente</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Uso eficiente de los recursos</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Ventaja competitiva</span>
                </li>
              </ul>
            </Card>
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center">
                  <ArrowRight className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Desventajas</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                  <span>Mayor costo</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                  <span>Riesgo de segmentar demasiado</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                  <span>Dificultad para obtener información precisa</span>
                </li>
                <li className="flex items-start gap-3">
                  <ArrowRight className="w-5 h-5 text-chart-2 flex-shrink-0 mt-0.5" />
                  <span>Competencia en los mismos segmentos</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 2 - Slides adicionales (15-18)
  {
    id: 15,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={15} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20 mb-6">
              <MapPin className="w-4 h-4 text-chart-2" />
              <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Expositor 2 - Detalle</span>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Ubicación Geográfica</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Se refiere al lugar donde están las empresas. Es importante porque influye en los costos de transporte, la logística y las diferencias culturales o económicas entre regiones.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-chart-2/10 to-primary/10 border-0 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-8 h-8 text-chart-2 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-4">Impacto en el Negocio:</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-2 mt-2" />
                        <p className="text-muted-foreground">Costos de transporte y logística</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                        <p className="text-muted-foreground">Diferencias culturales entre regiones</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-3 mt-2" />
                        <p className="text-muted-foreground">Variaciones económicas regionales</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            <div className="opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <img src={globalMap} alt="Ubicación geográfica de empresas" className="w-full rounded-2xl shadow-2xl" />
            </div>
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
          <SlideNumber number={16} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Tipo de Organización</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Depende del sector al que pertenece la empresa compradora, como manufactura, educación, salud o gobierno. Cada tipo de organización tiene necesidades diferentes.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Layers, title: 'Manufactura', desc: 'Producción industrial', color: 'primary', delay: '0.6s' },
              { icon: GraduationCap, title: 'Educación', desc: 'Instituciones educativas', color: 'chart-2', delay: '0.8s' },
              { icon: Heart, title: 'Salud', desc: 'Servicios médicos', color: 'chart-3', delay: '1.0s' },
              { icon: Building2, title: 'Gobierno', desc: 'Sector público', color: 'chart-4', delay: '1.2s' }
            ].map((org, i) => (
              <Card key={i} className="p-6 text-center space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${org.delay} forwards` }}>
                <div className={`w-16 h-16 rounded-full bg-${org.color}/10 flex items-center justify-center mx-auto`}>
                  <org.icon className={`w-8 h-8 text-${org.color}`} />
                </div>
                <h3 className="font-bold text-lg text-foreground">{org.title}</h3>
                <p className="text-muted-foreground text-sm">{org.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 17,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={17} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Tamaño de la Organización</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Se puede medir por número de empleados, ventas o capacidad productiva. Las grandes empresas buscan soluciones integrales, mientras que las pequeñas prefieren flexibilidad y precios accesibles.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Grandes Empresas</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <span>Buscan soluciones integrales</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <span>Contratos de volumen</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-chart-3 flex-shrink-0 mt-0.5" />
                  <span>Servicio personalizado</span>
                </li>
              </ul>
            </Card>
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Pequeñas Empresas</h3>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Prefieren flexibilidad</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Precios accesibles</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>Agilidad en decisiones</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 18,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10">
          <SlideNumber number={18} />
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Uso del Producto</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              Indica cómo la empresa utilizará el producto: para consumo interno, para revender o como parte de su proceso productivo.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: Home, title: 'Consumo Interno', desc: 'Para uso dentro de la organización en operaciones diarias', color: 'chart-4', delay: '0.6s' },
              { icon: ShoppingCart, title: 'Reventa', desc: 'Para comercializar a clientes finales o intermediarios', color: 'primary', delay: '0.8s' },
              { icon: Layers, title: 'Proceso Productivo', desc: 'Como insumo o componente para fabricación', color: 'chart-2', delay: '1.0s' }
            ].map((uso, i) => (
              <Card key={i} className="p-6 space-y-4 opacity-0" style={{ animation: `slideInUp 0.7s ease-out ${uso.delay} forwards` }}>
                <div className={`w-16 h-16 rounded-full bg-${uso.color}/10 flex items-center justify-center mx-auto`}>
                  <uso.icon className={`w-8 h-8 text-${uso.color}`} />
                </div>
                <h3 className="font-bold text-xl text-foreground text-center">{uso.title}</h3>
                <p className="text-muted-foreground text-center leading-relaxed">{uso.desc}</p>
              </Card>
            ))}
          </div>
          <Card className="max-w-4xl mx-auto p-6 bg-gradient-to-r from-chart-2/10 to-primary/10 border-0 opacity-0 animate-[fadeInUp_0.8s_ease-out_1.4s_forwards]">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-chart-2 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">En Resumen:</h4>
                <p className="text-muted-foreground">
                  Estas variables ayudan a las empresas a entender mejor a sus clientes, adaptar sus estrategias y ofrecer productos o servicios más adecuados a cada segmento del mercado empresarial.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },