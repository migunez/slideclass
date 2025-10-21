import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight, Zap, Brain, Eye, BookOpen, Star, Globe, BarChart3, Calendar, GraduationCap, Info, Megaphone, Smartphone, DollarSign, Thermometer, Sparkles, QrCode, Wrench, Package, Factory, Store, Briefcase, Coffee, Car, Clock, Shield, Award, Compass, Flame, Snowflake, Sun, TreePine, Utensils, Baby } from 'lucide-react';
import Slide from './Slide';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import InteractiveSlide from './InteractiveSlide';

// Importando las imágenes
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
import diapositiva2Img2 from '@assets/generated_images/diapositiva2-img2.png';
import diapositiva3Img1 from '@assets/generated_images/diapositiva3-img1.png';
import diapositiva4Img1 from '@assets/generated_images/diapositiva4-img1.png';
import diapositiva4Img2 from '@assets/generated_images/diapositiva4-img2.png';
import diapositiva5Img1 from '@assets/generated_images/diapositiva5-img1.png';
import piramide6 from '@assets/generated_images/0-Piramide6.png';
import ideasImage from '@assets/generated_images/ideas.jpg';
import personalidadImage from '@assets/generated_images/personalidad.webp';
import actitudImage from '@assets/generated_images/actitud.jpeg';
import mercasegImage from '@assets/generated_images/mercaseg.png';
import ventasegImage from '@assets/generated_images/ventaseg.jpeg';
import demograsegImage from '@assets/generated_images/demograseg.jpeg';
import geograsegImage from '@assets/generated_images/geograseg.jpg';
import psicosegImage from '@assets/generated_images/psicoseg.jpg';
import behaviorImage from '@assets/generated_images/behavior.png';
import familyImage from '@assets/generated_images/family.jpg';
import unityImage from '@assets/generated_images/unity.webp';


// Componente para el número de slide
const SlideNumber = ({ number }: { number: number }) => (
  <div className="absolute top-8 right-8 z-50">
    <div className="bg-background/90 backdrop-blur-md border border-border/50 rounded-2xl px-4 py-2 shadow-lg">
      <span className="text-sm font-mono text-muted-foreground font-medium">
        {number.toString().padStart(2, '0')}
      </span>
    </div>
  </div>
);

// Componente para el slide interactivo con QR
const InteractiveQRSlide = () => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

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
    <Slide variant="centered">
      <div className="h-full flex items-center justify-center relative overflow-hidden">
        <SlideNumber number={31} />

        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />

        <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto px-8">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <QrCode className="w-8 h-8 text-primary" />
              <span className="font-mono text-lg uppercase tracking-wider text-primary font-semibold">Interacción en Vivo</span>
            </div>

            <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground leading-tight">
              <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                ¡Participa Ahora!
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Escanea el código QR y envía una palabra relacionada con marketing
            </p>
          </div>

          <div className="flex justify-center">
            <Card className="p-8 bg-gradient-to-br from-primary/5 via-background to-chart-2/5 border-primary/20 shadow-xl">
              {qrCodeUrl ? (
                <img
                  src={qrCodeUrl}
                  alt="Código QR para participar"
                  className="w-64 h-64 rounded-xl"
                />
              ) : (
                <div className="w-64 h-64 bg-muted/20 rounded-xl flex items-center justify-center">
                  <QrCode className="w-32 h-32 text-muted-foreground" />
                </div>
              )}
              <p className="text-center mt-4 text-sm text-muted-foreground font-mono">
                {window.location.origin}/join
              </p>
            </Card>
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
      </div>
    </Slide>
  );
};

export const slides = [
  // EXPOSITOR 1 - Slides 1-5: Segmentación de mercado y factores de decisión
  {
    id: 1,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={1} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Expositor 1</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercado
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                ¿Alguna vez se han preguntado por qué preferimos una marca sobre otra, o qué nos lleva a elegir un producto?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl">
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                    <Brain className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground text-center">Factores de Decisión</h3>
                  <p className="text-muted-foreground text-center">Elementos que influyen en nuestras decisiones de compra</p>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl">
                <div className="space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-chart-2/10 flex items-center justify-center mx-auto">
                    <Users className="w-8 h-8 text-chart-2" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground text-center">Influencia Social</h3>
                  <p className="text-muted-foreground text-center">Cómo los grupos moldean nuestras preferencias</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },  {
   
 id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12 px-8">
          <SlideNumber number={2} />
          
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-2/10 border border-chart-2/20">
              <div className="w-2 h-2 rounded-full bg-chart-2" />
              <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Expositor 1</span>
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
              Factores que influyen en el proceso de decisión de compra
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Se clasifican en tres tipos
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center space-y-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto">
                  <Info className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">Factores Informativos</h3>
                  <p className="text-muted-foreground text-sm">Fuentes de información que influyen en la decisión</p>
                </div>
              </Card>

              <Card className="p-6 text-center space-y-4 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">Factores Sociales</h3>
                  <p className="text-muted-foreground text-sm">Influencia de la sociedad y cultura</p>
                </div>
              </Card>

              <Card className="p-6 text-center space-y-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <div className="w-16 h-16 rounded-2xl bg-chart-3/20 flex items-center justify-center mx-auto">
                  <Network className="w-8 h-8 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground mb-2">Factores de Grupo</h3>
                  <p className="text-muted-foreground text-sm">Impacto de grupos de referencia y familia</p>
                </div>
              </Card>
            </div>

            {/* Imagen de factores de decisión */}
            <div className="relative">
              <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={diapositiva2Img2}
                    alt="Factores de decisión de compra - Análisis de datos y redes sociales"
                    className="w-full h-96 object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-mono text-foreground">Decision Factors</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Proceso de Decisión</h4>
                  <p className="text-sm text-muted-foreground">Análisis de datos, redes sociales y factores informativos que influyen en las decisiones de compra del consumidor</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 3,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={3} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
              ¿Qué son los Factores de compra?
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Son todos los elementos que afectan la forma en que el consumidor piensa, siente y actúa antes de comprar un producto.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-chart-2/10 border-0">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-4">Ejemplos:</h3>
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

            <div className="relative">
              <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={diapositiva3Img1}
                    alt="Factores que influyen en las decisiones de compra"
                    className="w-full h-96 object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-mono text-foreground">Purchase Factors</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Factores de Compra</h4>
                  <p className="text-sm text-muted-foreground">Elementos que afectan cómo el consumidor piensa, siente y actúa antes de comprar un producto</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 4,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={4} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
              Factores Informativos
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Estos se dividen en dos tipos de fuentes informativas
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 space-y-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Sociales</h3>
              </div>
              
              <img
                src={diapositiva4Img1}
                alt="Fuentes sociales de información"
                className="w-full h-48 object-cover rounded-xl"
              />
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Son aquellas que provienen de otras personas: amigos, familiares, compañeros o incluso influencers.
              </p>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center">
                  <Megaphone className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-foreground">Fuentes Comerciales</h3>
              </div>
              
              <img
                src={diapositiva4Img2}
                alt="Fuentes comerciales de información"
                className="w-full h-48 object-cover rounded-xl"
              />
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Aquí entra la publicidad, los vendedores, las redes sociales de las marcas, los catálogos o las promociones. Estas fuentes buscan persuadir al consumidor con estrategias visuales, mensajes atractivos o descuentos.
              </p>
            </Card>
          </div>

          <Card className="max-w-4xl mx-auto p-6 bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">Diferencia:</h4>
                <p className="text-muted-foreground">
                  Las fuentes sociales nos informan por experiencia, mientras que las comerciales nos motivan con estrategias de marketing.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },  {

    id: 5,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={5} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground">
              Factores Sociales y de Grupo
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Moldean nuestra manera de pensar y de consumir
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            <Card className="p-6 space-y-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl text-foreground text-center">Cultura</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Es el conjunto de valores, costumbres y creencias que compartimos como sociedad. La cultura nos dice qué es normal y qué no.
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
              <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-chart-2" />
              </div>
              <h3 className="font-bold text-xl text-foreground text-center">Subcultura</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                Dentro de una cultura existen subgrupos más pequeños con características propias, como los jóvenes, los adultos mayores, o incluso comunidades urbanas o rurales.
              </p>
            </Card>

            <Card className="p-6 space-y-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
              <div className="w-16 h-16 rounded-2xl bg-chart-3/20 flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 text-chart-3" />
              </div>
              <h3 className="font-bold text-xl text-foreground text-center">Clases Sociales</h3>
              <p className="text-muted-foreground text-center leading-relaxed text-sm">
                También influyen en el poder adquisitivo y el tipo de consumo. (Ingreso, ocupación, educación)
              </p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
                <Network className="w-12 h-12 text-chart-4 mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Grupos de Referencia</h4>
                <p className="text-sm text-muted-foreground">
                  Son las personas o grupos que influyen en nuestras actitudes, valores o comportamientos. Por ejemplo, nuestros amigos, compañeros de clase o incluso personas famosas que admiramos.
                </p>
              </Card>
              
              <Card className="p-6 text-center bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
                <Home className="w-12 h-12 text-chart-5 mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">La Familia</h4>
                <p className="text-sm text-muted-foreground">
                  Tiene una gran influencia en nuestras decisiones. Desde pequeños aprendemos qué comprar, qué marcas preferir y qué hábitos de consumo tener.
                </p>
              </Card>
              
              <Card className="p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Unidad Familiar</h4>
                <p className="text-sm text-muted-foreground">
                  Se refiere a las personas que conviven en un mismo hogar y comparten decisiones de compra. Aquí influyen tanto los padres como los hijos.
                </p>
              </Card>
            </div>

            {/* Espacio para imagen */}
            <div className="relative">
              <Card className="overflow-hidden bg-gradient-to-br from-chart-2/10 to-chart-3/10 border-chart-2/20">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={diapositiva5Img1}
                    alt="Factores sociales y de grupo - Influencia social en el comportamiento del consumidor"
                    className="w-full h-96 object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-mono text-foreground">Social Factors</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Influencia Social</h4>
                  <p className="text-sm text-muted-foreground">Representación visual de cómo los factores sociales moldean el comportamiento del consumidor</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 2 - Slides 6-10: Variables para segmentar mercado industrial
  {
    id: 6,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={6} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-chart-2/5 via-background to-primary/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-chart-2/10 border border-chart-2/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-chart-2 font-semibold">Expositor 2</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-2 via-primary to-chart-3 bg-clip-text text-transparent">
                  Variables para Segmentar un Mercado Industrial
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                En los mercados industriales o empresariales, la segmentación consiste en dividir a las empresas compradoras en grupos con características y necesidades similares.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card className="p-6 text-center bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-bold text-lg text-foreground">Ubicación Geográfica</h3>
              </Card>

              <Card className="p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-foreground">Tipo de Organización</h3>
              </Card>

              <Card className="p-6 text-center bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <div className="w-16 h-16 rounded-2xl bg-chart-3/20 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-bold text-lg text-foreground">Tamaño de Organización</h3>
              </Card>

              <Card className="p-6 text-center bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
                <div className="w-16 h-16 rounded-2xl bg-chart-4/20 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="font-bold text-lg text-foreground">Uso del Producto</h3>
              </Card>
            </div>

            <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
              <p className="text-lg text-muted-foreground text-center">
                <span className="font-semibold text-foreground">En resumen:</span> Estas variables ayudan a las empresas a entender mejor a sus clientes, adaptar sus estrategias y ofrecer productos o servicios más adecuados a cada segmento del mercado empresarial.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },  {

    id: 7,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={7} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Variable 1</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                    Ubicación Geográfica
                  </span>
                </h2>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Se refiere al lugar donde están las empresas. Es importante porque influye en los costos de transporte, la logística y las diferencias culturales o económicas entre regiones.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-foreground">Consideraciones Clave</h3>
                <div className="space-y-4">
                  {[
                    'Costos de transporte y logística',
                    'Regulaciones y normativas locales',
                    'Diferencias culturales y económicas',
                    'Infraestructura y accesibilidad',
                    'Proximidad a proveedores y clientes'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
                <img
                  src={globalMap}
                  alt="Mapa global de mercados"
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Alcance Global</h4>
                  <p className="text-sm text-muted-foreground">La ubicación geográfica determina estrategias de entrada y expansión en mercados internacionales</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 8,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={8} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
            <div className="lg:col-span-5">
              <Card className="overflow-hidden bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <img
                  src={businessSectors}
                  alt="Diversidad de sectores empresariales"
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Sectores Diversos</h4>
                  <p className="text-sm text-muted-foreground">Cada sector tiene necesidades específicas y procesos de compra únicos</p>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-3/10 border border-chart-3/20">
                  <div className="w-2 h-2 rounded-full bg-chart-3" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-3 font-semibold">Variable 2</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  <span className="bg-gradient-to-r from-chart-3 to-primary bg-clip-text text-transparent">
                    Tipo de Organización
                  </span>
                </h2>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Depende del sector al que pertenece la empresa compradora, como manufactura, educación, salud o gobierno. Cada tipo de organización tiene necesidades diferentes.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Factory, title: 'Manufactura', desc: 'Producción industrial y fabricación' },
                  { icon: GraduationCap, title: 'Educación', desc: 'Instituciones educativas y académicas' },
                  { icon: Heart, title: 'Salud', desc: 'Hospitales y centros médicos' },
                  { icon: Building2, title: 'Gobierno', desc: 'Entidades públicas y administrativas' },
                  { icon: Store, title: 'Retail', desc: 'Comercio minorista y distribución' },
                  { icon: Briefcase, title: 'Servicios', desc: 'Empresas de servicios profesionales' }
                ].map((sector, i) => (
                  <Card key={i} className="p-4 bg-gradient-to-br from-chart-3/5 to-chart-3/10 border-chart-3/20">
                    <div className="flex items-center gap-3">
                      <sector.icon className="w-6 h-6 text-chart-3" />
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{sector.title}</h4>
                        <p className="text-xs text-muted-foreground">{sector.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 9,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={9} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-4/10 border border-chart-4/20">
                  <div className="w-2 h-2 rounded-full bg-chart-4" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-4 font-semibold">Variable 3</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  <span className="bg-gradient-to-r from-chart-4 to-chart-2 bg-clip-text text-transparent">
                    Tamaño de la Organización
                  </span>
                </h2>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Se puede medir por número de empleados, ventas o capacidad productiva. Las grandes empresas buscan soluciones integrales, mientras que las pequeñas prefieren flexibilidad y precios accesibles.
                </p>
              </div>

              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-foreground">Clasificación por Tamaño</h3>
                <div className="space-y-4">
                  {[
                    { size: 'Microempresa', employees: '1-10 empleados', characteristics: 'Decisiones rápidas, recursos limitados, enfoque personal' },
                    { size: 'Pequeña', employees: '11-50 empleados', characteristics: 'Estructura simple, enfoque local, flexibilidad' },
                    { size: 'Mediana', employees: '51-250 empleados', characteristics: 'Procesos más formales, crecimiento, especialización' },
                    { size: 'Grande', employees: '250+ empleados', characteristics: 'Estructura compleja, múltiples departamentos, procesos establecidos' }
                  ].map((category, i) => (
                    <Card key={i} className="p-4 bg-gradient-to-br from-chart-4/5 to-chart-4/10 border-chart-4/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">{category.size}</h4>
                          <p className="text-sm text-chart-4">{category.employees}</p>
                        </div>
                        <div className="text-right max-w-xs">
                          <p className="text-sm text-muted-foreground">{category.characteristics}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="overflow-hidden bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
                <img
                  src={smallVsLarge}
                  alt="Comparación entre empresas pequeñas y grandes"
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Diferencias Clave</h4>
                  <p className="text-sm text-muted-foreground">El tamaño determina la complejidad de los procesos de compra y toma de decisiones</p>
                </div>
              </Card>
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
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={10} />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto">
            <div className="lg:col-span-5">
              <Card className="overflow-hidden bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
                <img
                  src={productUsage}
                  alt="Uso de productos en contexto empresarial"
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Aplicaciones Diversas</h4>
                  <p className="text-sm text-muted-foreground">El uso específico determina los requisitos técnicos y criterios de evaluación</p>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-5/10 border border-chart-5/20">
                  <div className="w-2 h-2 rounded-full bg-chart-5" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-5 font-semibold">Variable 4</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                  <span className="bg-gradient-to-r from-chart-5 to-chart-3 bg-clip-text text-transparent">
                    Uso del Producto
                  </span>
                </h2>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Indica cómo la empresa utilizará el producto: para consumo interno, para revender o como parte de su proceso productivo.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: Target, title: 'Consumo Interno', desc: 'Uso directo dentro de la organización para operaciones internas' },
                  { icon: ShoppingCart, title: 'Reventa', desc: 'Comercialización del producto a otros clientes o mercados' },
                  { icon: Wrench, title: 'Proceso Productivo', desc: 'Componente o materia prima para fabricación de otros productos' },
                  { icon: Package, title: 'Herramienta de Trabajo', desc: 'Equipos y herramientas para facilitar procesos operativos' }
                ].map((use, i) => (
                  <Card key={i} className="p-6 bg-gradient-to-br from-chart-5/5 to-chart-5/10 border-chart-5/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-chart-5/20 flex items-center justify-center flex-shrink-0">
                        <use.icon className="w-6 h-6 text-chart-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{use.title}</h4>
                        <p className="text-sm text-muted-foreground">{use.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 3 - Slides 11-15: Factores Psicológicos
  {
    id: 11,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={11} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-chart-3/5 via-background to-chart-4/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-chart-3/10 border border-chart-3/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-chart-3 font-semibold">Expositor 3</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-3 via-chart-4 to-primary bg-clip-text text-transparent">
                  Factores Psicológicos en la Segmentación de Mercado
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Los factores psicológicos son fundamentales para comprender por qué los consumidores compran, cómo piensan y qué los impulsa a actuar.
              </p>
            </div>

            <Card className="p-8 max-w-4xl mx-auto bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-chart-3/20">
              <div className="flex items-start gap-4">
                <Brain className="w-8 h-8 text-chart-3 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="font-bold text-xl text-foreground mb-4">Importancia Estratégica</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Estos factores ayudan a las empresas a crear estrategias más efectivas para atraer y fidelizar clientes, ya que cada persona reacciona de manera distinta ante los estímulos del mercado.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { icon: Zap, title: 'Motivación', color: 'chart-3' },
                { icon: Eye, title: 'Percepción', color: 'chart-4' },
                { icon: BookOpen, title: 'Aprendizaje', color: 'primary' },
                { icon: UserCircle, title: 'Personalidad', color: 'chart-2' },
                { icon: Heart, title: 'Actitud', color: 'chart-5' }
              ].map((factor, i) => (
                <Card key={i} className="p-4 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-12 h-12 rounded-xl bg-${factor.color}/10 flex items-center justify-center mx-auto mb-3`}>
                    <factor.icon className={`w-6 h-6 text-${factor.color}`} />
                  </div>
                  <h4 className="font-semibold text-foreground text-sm">{factor.title}</h4>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Slide>
    ),
  },  {

    id: 12,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={12} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Los Cinco Elementos Principales
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Incluyen cinco elementos principales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-3/20 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-chart-3" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">1. Motivación</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Impulso interno que mueve al consumidor a satisfacer una necesidad.
              </p>
              <div className="bg-chart-3/10 p-4 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-chart-3">Ejemplo:</span> comprar ropa deportiva para verse bien o sentirse saludable.
                </p>
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-4/20 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">2. Percepción</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Forma en que las personas interpretan los estímulos del mercado.
              </p>
              <div className="bg-chart-4/10 p-4 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-chart-4">Ejemplo:</span> Un empaque o color puede influir en cómo se percibe la calidad.
                </p>
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">3. Aprendizaje</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Cambio de comportamiento basado en la experiencia con una marca.
              </p>
              <div className="bg-primary/10 p-4 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">Ejemplo:</span> si una compra fue positiva, se repite.
                </p>
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center">
                  <UserCircle className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">4. Personalidad</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Rasgos que determinan cómo actúa y elige el consumidor.
              </p>
              <div className="bg-chart-2/10 p-4 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-chart-2">Ejemplo:</span> marcas dinámicas para personas activas, discretas para personas tranquilas.
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-8 max-w-4xl mx-auto bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-chart-5/20 flex items-center justify-center">
                <Heart className="w-8 h-8 text-chart-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground">5. Actitud</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Predisposición positiva o negativa hacia un producto o marca. Se forma por experiencias, creencias y emociones.
            </p>
          </Card>
        </div>
      </Slide>
    ),
  },

  {
    id: 13,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={13} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Motivación del Consumidor
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Impulso interno que mueve al consumidor a satisfacer una necesidad
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Tipos de Motivación</h3>
                <div className="space-y-4">
                  {[
                    { type: 'Fisiológicas', desc: 'Necesidades básicas: hambre, sed, sueño', icon: Heart },
                    { type: 'Seguridad', desc: 'Protección física y económica', icon: Shield },
                    { type: 'Sociales', desc: 'Pertenencia y aceptación social', icon: Users },
                    { type: 'Estima', desc: 'Reconocimiento y autoestima', icon: Award },
                    { type: 'Autorrealización', desc: 'Desarrollo personal y creatividad', icon: Star }
                  ].map((motivation, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-chart-3/20 flex items-center justify-center flex-shrink-0">
                        <motivation.icon className="w-5 h-5 text-chart-3" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{motivation.type}</h4>
                        <p className="text-sm text-muted-foreground">{motivation.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              {/* Espacio para imagen */}
              <Card className="overflow-hidden bg-gradient-to-br from-chart-3/10 to-chart-4/10 border-chart-3/20">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={piramide6}
                    alt="Pirámide de Maslow - Jerarquía de necesidades del consumidor"
                    className="w-full h-64 object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-mono text-foreground">Maslow Pyramid</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-foreground mb-1 text-sm">Jerarquía de Necesidades</h4>
                  <p className="text-xs text-muted-foreground">Representación visual de los diferentes niveles de motivación del consumidor</p>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Coffee className="w-6 h-6 text-primary" />
                  <h4 className="font-semibold text-foreground">Ejemplo Práctico</h4>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Una persona compra ropa deportiva no solo por necesidad física, sino también por motivaciones sociales (verse bien ante otros) y de autoestima (sentirse saludable y atractiva).
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-chart-2/5 to-chart-2/10 border-chart-2/20">
                <div className="flex items-center gap-3 mb-4">
                  <Car className="w-6 h-6 text-chart-2" />
                  <h4 className="font-semibold text-foreground">Motivación Múltiple</h4>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  La compra de un automóvil puede estar motivada por necesidades de transporte (fisiológica), estatus social (estima) y expresión personal (autorrealización).
                </p>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 14,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={14} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Percepción y Aprendizaje
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Cómo interpretamos los estímulos y modificamos nuestro comportamiento
            </p>
            
            {/* Imagen ilustrativa */}
            <div className="flex justify-center mb-6">
              <div className="relative w-96 h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={ideasImage} 
                  alt="Ideas y conceptos de aprendizaje" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">Percepción y Procesamiento de Ideas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-4/20 flex items-center justify-center">
                  <Eye className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Percepción</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                La forma en que las personas interpretan los estímulos del mercado a través de sus sentidos y experiencias previas.
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Elementos Clave:</h4>
                <div className="space-y-3">
                  {[
                    { element: 'Atención Selectiva', desc: 'Filtramos información relevante' },
                    { element: 'Distorsión Selectiva', desc: 'Interpretamos según nuestras creencias' },
                    { element: 'Retención Selectiva', desc: 'Recordamos lo que nos interesa' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-chart-4 mt-2" />
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.element}:</span>
                        <span className="text-muted-foreground text-sm ml-2">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Aprendizaje</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Cambio de comportamiento basado en la experiencia con una marca o producto.
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Tipos de Aprendizaje:</h4>
                <div className="space-y-3">
                  {[
                    { type: 'Por Condicionamiento', desc: 'Asociaciones repetidas marca-beneficio' },
                    { type: 'Por Observación', desc: 'Imitación de comportamientos exitosos' },
                    { type: 'Por Experiencia', desc: 'Prueba directa del producto' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.type}:</span>
                        <span className="text-muted-foreground text-sm ml-2">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-chart-3/10 to-chart-4/10 border-0">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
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

  {
    id: 15,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={15} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Personalidad y Actitud
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Los rasgos individuales y predisposiciones que definen el comportamiento del consumidor
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-2/20 flex items-center justify-center">
                  <UserCircle className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Personalidad</h3>
              </div>
              
              {/* Imagen de personalidad */}
              <div className="flex justify-center my-4">
                <div className="relative w-72 h-48 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={personalidadImage} 
                    alt="Rasgos de personalidad" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-chart-2/20 to-transparent" />
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Rasgos únicos que determinan cómo actúa y elige el consumidor en diferentes situaciones.
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Dimensiones:</h4>
                <div className="space-y-3">
                  {[
                    'Extroversión vs Introversión',
                    'Apertura a Experiencias',
                    'Responsabilidad',
                    'Amabilidad',
                    'Estabilidad Emocional'
                  ].map((trait, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-chart-2 mt-2" />
                      <span className="text-muted-foreground text-sm">{trait}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-5/20 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-chart-5" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Actitud</h3>
              </div>
              
              {/* Imagen de actitud */}
              <div className="flex justify-center my-4">
                <div className="relative w-72 h-48 rounded-xl overflow-hidden shadow-lg">
                  <img 
                    src={actitudImage} 
                    alt="Actitudes del consumidor" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-chart-5/20 to-transparent" />
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Predisposición positiva o negativa hacia un producto o marca, formada por experiencias, creencias y emociones.
              </p>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Componentes:</h4>
                <div className="space-y-3">
                  {[
                    { component: 'Cognitivo', desc: 'Conocimientos y creencias', icon: Brain },
                    { component: 'Afectivo', desc: 'Sentimientos y emociones', icon: Heart },
                    { component: 'Conductual', desc: 'Intención de compra', icon: ArrowRight }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-chart-5/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-chart-5" />
                      </div>
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.component}:</span>
                        <span className="text-muted-foreground text-sm ml-2">{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 4 - Slides 16-20: Factores situacionales y segmentación
  {
    id: 16,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={16} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-chart-4/5 via-background to-chart-5/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-chart-4/10 border border-chart-4/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-chart-4 animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-chart-4 font-semibold">Expositor 4</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-4 via-chart-5 to-primary bg-clip-text text-transparent">
                  Factores Situacionales
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Cuándo, dónde, por qué y cómo compran las personas
              </p>
            </div>

            <Card className="p-8 max-w-4xl mx-auto bg-gradient-to-br from-chart-4/10 to-chart-5/10 border-chart-4/20">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-chart-4 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="font-bold text-xl text-foreground mb-4">Contexto de Compra</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    El proceso de decisión de compra no solo depende de los gustos o la personalidad del consumidor, sino también del contexto en el que se realiza la compra. A este conjunto de influencias externas se le llama factores situacionales.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Clock, title: 'Cuándo', desc: 'Momento de compra', color: 'chart-4' },
                { icon: MapPin, title: 'Dónde', desc: 'Lugar de compra', color: 'chart-5' },
                { icon: Lightbulb, title: 'Por qué', desc: 'Razón de compra', color: 'primary' },
                { icon: ShoppingCart, title: 'Cómo', desc: 'Forma de compra', color: 'chart-2' }
              ].map((factor, i) => (
                <Card key={i} className="p-6 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-16 h-16 rounded-2xl bg-${factor.color}/10 flex items-center justify-center mx-auto mb-4`}>
                    <factor.icon className={`w-8 h-8 text-${factor.color}`} />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{factor.title}</h3>
                  <p className="text-sm text-muted-foreground">{factor.desc}</p>
                </Card>
              ))}
            </div>

            <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
              <p className="text-muted-foreground text-center">
                Estos factores explican cuándo, dónde, por qué y cómo compran las personas, y pueden hacer que una misma persona tome decisiones diferentes según la situación.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 17,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={17} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Cuándo, Dónde y Cómo Compran
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Los factores situacionales que determinan el comportamiento de compra
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-4/20 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-chart-4" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Cuándo Compran</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Los consumidores suelen modificar su comportamiento según la hora del día, el día de la semana, la temporada o una fecha especial.
              </p>

              <div className="space-y-3">
                {[
                  { time: 'Hora del día', example: 'Café por la mañana' },
                  { time: 'Día de la semana', example: 'Compras los fines de semana' },
                  { time: 'Temporada', example: 'Ropa de invierno en diciembre' },
                  { time: 'Fechas especiales', example: 'Regalos en Navidad' }
                ].map((item, i) => (
                  <div key={i} className="bg-chart-4/10 p-3 rounded-lg">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-chart-4 mt-2 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.time}:</span>
                        <span className="text-muted-foreground text-sm ml-2">{item.example}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-chart-5/20 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-chart-5" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Dónde Compran</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Puede ser una tienda física, un centro comercial, un mercado local o una tienda en línea.
              </p>

              <div className="space-y-3">
                {[
                  { place: 'Tienda física', icon: Store, desc: 'Experiencia táctil' },
                  { place: 'Centro comercial', icon: Building2, desc: 'Variedad y entretenimiento' },
                  { place: 'Mercado local', icon: Home, desc: 'Productos frescos' },
                  { place: 'Tienda en línea', icon: Smartphone, desc: 'Conveniencia' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-chart-5/20 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-chart-5" />
                    </div>
                    <div>
                      <span className="font-medium text-foreground text-sm">{item.place}:</span>
                      <span className="text-muted-foreground text-sm ml-2">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 space-y-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <ShoppingCart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Cómo Compran</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Finalmente, el "cómo" se refiere a la manera en que el consumidor realiza la compra. Esto incluye si lo hace solo o acompañado, si planea la compra o actúa por impulso, y también el medio de pago o el canal de compra que utiliza.
              </p>

              <div className="space-y-3">
                {[
                  { aspect: 'Acompañamiento', desc: 'Solo o con familia/amigos' },
                  { aspect: 'Planificación', desc: 'Planificada vs impulso' },
                  { aspect: 'Medio de pago', desc: 'Efectivo, tarjeta, digital' },
                  { aspect: 'Canal', desc: 'Presencial, online, móvil' }
                ].map((item, i) => (
                  <div key={i} className="bg-primary/10 p-3 rounded-lg">
                    <div className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.aspect}:</span>
                        <span className="text-muted-foreground text-sm ml-2">{item.desc}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={18} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Segmentación de Mercado: Concepto
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              La segmentación de mercado es el proceso mediante el cual una empresa divide el mercado total en grupos más pequeños de consumidores que tienen características, necesidades o comportamientos similares.
            </p>
            
            {/* Imagen de segmentación de mercado */}
            <div className="flex justify-center mb-8">
              <div className="relative w-96 h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={mercasegImage} 
                  alt="Concepto de segmentación de mercado" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">División Estratégica del Mercado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="flex items-start gap-4">
                  <Target className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-4">Objetivo Principal</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Identificar grupos homogéneos de consumidores para desarrollar estrategias de marketing más efectivas y personalizadas.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="flex items-start gap-4">
                  <Layers className="w-8 h-8 text-chart-2 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-foreground mb-4">Proceso de Segmentación</h3>
                    <div className="space-y-3">
                      {[
                        'Identificar variables de segmentación',
                        'Analizar características del mercado',
                        'Formar segmentos homogéneos',
                        'Evaluar atractivo de segmentos',
                        'Seleccionar mercados objetivo'
                      ].map((step, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 rounded-full bg-chart-2/20 flex items-center justify-center text-xs font-bold text-chart-2">
                            {i + 1}
                          </div>
                          <span className="text-muted-foreground text-sm">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Mercado Total</h4>
                <p className="text-sm text-muted-foreground">Todos los consumidores potenciales</p>
              </Card>

              <div className="flex items-center justify-center">
                <ArrowRight className="w-8 h-8 text-muted-foreground" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { segment: 'Segmento A', color: 'primary', desc: 'Jóvenes urbanos' },
                  { segment: 'Segmento B', color: 'chart-2', desc: 'Familias tradicionales' },
                  { segment: 'Segmento C', color: 'chart-3', desc: 'Profesionales' },
                  { segment: 'Segmento D', color: 'chart-4', desc: 'Adultos mayores' }
                ].map((item, i) => (
                  <Card key={i} className="p-4 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                    <div className={`w-12 h-12 rounded-xl bg-${item.color}/10 flex items-center justify-center mx-auto mb-3`}>
                      <UserCircle className={`w-6 h-6 text-${item.color}`} />
                    </div>
                    <h5 className="font-semibold text-foreground text-sm mb-1">{item.segment}</h5>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },  {
 
   id: 19,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={19} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Ventajas de la Segmentación de Mercado
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Beneficios estratégicos de dividir el mercado en segmentos específicos
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: Users,
                  title: '1. Mejor conocimiento del cliente',
                  desc: 'Comprensión profunda de necesidades, preferencias y comportamientos específicos de cada segmento.',
                  color: 'primary'
                },
                {
                  icon: Target,
                  title: '2. Estrategias de marketing más efectivas',
                  desc: 'Desarrollo de campañas de marketing personalizadas que resuenan mejor con cada grupo.',
                  color: 'chart-2'
                },
                {
                  icon: Heart,
                  title: '3. Mayor satisfacción del cliente',
                  desc: 'Productos y servicios adaptados que satisfacen mejor las necesidades específicas.',
                  color: 'chart-3'
                },
                {
                  icon: DollarSign,
                  title: '4. Uso eficiente de los recursos',
                  desc: 'Optimización del presupuesto de marketing al enfocar esfuerzos en segmentos más rentables.',
                  color: 'chart-4'
                },
                {
                  icon: Award,
                  title: '5. Ventaja competitiva',
                  desc: 'Diferenciación en el mercado al atender mejor las necesidades de segmentos específicos.',
                  color: 'chart-5'
                }
              ].slice(0, 4).map((advantage, i) => (
                <Card key={i} className="p-4 space-y-3 bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-12 h-12 rounded-xl bg-${advantage.color}/10 flex items-center justify-center mx-auto`}>
                    <advantage.icon className={`w-6 h-6 text-${advantage.color}`} />
                  </div>
                  <h3 className="font-bold text-base text-foreground text-center">{advantage.title}</h3>
                  <p className="text-muted-foreground text-center leading-relaxed text-sm">{advantage.desc}</p>
                </Card>
              ))}
            </div>

            {/* Imagen de ventajas de segmentación */}
            <div className="relative">
              <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-chart-2/10 border-primary/20">
                <div className="relative w-full h-96 rounded-xl overflow-hidden">
                  <img 
                    src={ventasegImage} 
                    alt="Ventajas de la segmentación de mercado" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">Ventajas Competitivas</h4>
                  <p className="text-sm text-muted-foreground">Beneficios estratégicos de la segmentación en los resultados empresariales</p>
                </div>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="text-3xl font-bold text-primary mb-2">85%</div>
              <div className="text-sm text-muted-foreground">Mayor efectividad en campañas segmentadas</div>
            </Card>
            
            <Card className="p-6 text-center bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
              <div className="text-3xl font-bold text-chart-2 mb-2">40%</div>
              <div className="text-sm text-muted-foreground">Reducción en costos de marketing</div>
            </Card>
            
            <Card className="p-6 text-center bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
              <div className="text-3xl font-bold text-chart-3 mb-2">60%</div>
              <div className="text-sm text-muted-foreground">Aumento en satisfacción del cliente</div>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 20,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={20} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Desventajas de la Segmentación de Mercado
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Retos y limitaciones que deben considerarse en la estrategia de segmentación
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: DollarSign,
                title: '1. Mayor costo',
                desc: 'Desarrollar estrategias diferenciadas para cada segmento requiere más recursos financieros y humanos.',
                examples: ['Múltiples campañas publicitarias', 'Diferentes versiones de productos', 'Equipos especializados por segmento']
              },
              {
                icon: Target,
                title: '2. Riesgo de segmentar demasiado',
                desc: 'La hipersegmentación puede crear grupos muy pequeños que no sean económicamente viables.',
                examples: ['Segmentos muy específicos', 'Mercados demasiado pequeños', 'Complejidad operativa excesiva']
              },
              {
                icon: BarChart3,
                title: '3. Dificultad para obtener información precisa',
                desc: 'Conseguir datos precisos y actualizados sobre cada segmento puede ser complejo y costoso.',
                examples: ['Investigación de mercado costosa', 'Datos desactualizados', 'Información incompleta']
              },
              {
                icon: Users,
                title: '4. Competencia en los mismos segmentos',
                desc: 'Los segmentos atractivos suelen atraer a múltiples competidores, intensificando la rivalidad.',
                examples: ['Saturación de segmentos rentables', 'Guerra de precios', 'Necesidad de diferenciación constante']
              }
            ].map((disadvantage, i) => (
              <Card key={i} className="p-8 space-y-6 bg-gradient-to-br from-red-50/50 to-red-100/30 border-red-200/50">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center">
                    <disadvantage.icon className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground">{disadvantage.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {disadvantage.desc}
                </p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground text-sm">Ejemplos:</h4>
                  <div className="space-y-2">
                    {disadvantage.examples.map((example, j) => (
                      <div key={j} className="flex items-start gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
            <div className="flex items-start gap-4">
              <Lightbulb className="w-6 h-6 text-chart-3 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-foreground mb-2">Recomendación Estratégica:</h4>
                <p className="text-muted-foreground">
                  Es importante evaluar cuidadosamente el equilibrio entre los beneficios y costos de la segmentación, asegurándose de que cada segmento sea medible, accesible, sustancial y accionable.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Slide>
    ),
  },

  // EXPOSITOR 5 - Slides 21-25: Segmentación de productos de consumo masivo
  {
    id: 21,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={21} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-chart-5/5 via-background to-primary/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-chart-5/10 border border-chart-5/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-chart-5 animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-chart-5 font-semibold">Expositor 5</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-chart-5 via-primary to-chart-2 bg-clip-text text-transparent">
                  Segmentación de Productos de Consumo Masivo
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                La segmentación de mercados consiste en dividir un mercado amplio en grupos más pequeños de consumidores que comparten características similares.
              </p>
            </div>

            <Card className="p-8 max-w-4xl mx-auto bg-gradient-to-br from-chart-5/10 to-primary/10 border-chart-5/20">
              <div className="flex items-start gap-4">
                <Package className="w-8 h-8 text-chart-5 flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="font-bold text-xl text-foreground mb-4">Productos de Consumo Masivo</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    En el caso de los productos de consumo masivo, como alimentos, bebidas, artículos de limpieza o de cuidado personal, esta práctica resulta esencial para diseñar estrategias de marketing más efectivas y adaptadas a las necesidades reales del público.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Users, title: 'Demográfica', desc: 'Edad, sexo, ingresos', color: 'chart-5' },
                { icon: Globe, title: 'Geográfica', desc: 'Ubicación, clima', color: 'primary' },
                { icon: Heart, title: 'Psicográfica', desc: 'Estilo de vida, valores', color: 'chart-2' },
                { icon: ShoppingCart, title: 'Conductual', desc: 'Comportamiento de compra', color: 'chart-3' }
              ].map((variable, i) => (
                <Card key={i} className="p-6 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-16 h-16 rounded-2xl bg-${variable.color}/10 flex items-center justify-center mx-auto mb-4`}>
                    <variable.icon className={`w-8 h-8 text-${variable.color}`} />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{variable.title}</h3>
                  <p className="text-sm text-muted-foreground">{variable.desc}</p>
                </Card>
              ))}
            </div>

            <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
              <p className="text-muted-foreground text-center">
                Entre las principales formas de segmentar un mercado se encuentran las variables demográficas, geográficas, psicográficas y conductuales o por comportamiento.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },  {
  
  id: 22,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={22} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Segmentación Demográfica
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              La segmentación demográfica se basa en características objetivas y medibles de la población. Incluye variables como la edad, el sexo, el tamaño y el ciclo de vida familiar, el nivel educativo, la ocupación, los ingresos e incluso la religión o la etnia, cuando influyen en los hábitos de consumo.
            </p>
            
            {/* Imagen de segmentación demográfica */}
            <div className="flex justify-center mb-8">
              <div className="relative w-96 h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={demograsegImage} 
                  alt="Segmentación demográfica" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">Variables Demográficas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-chart-5/10 to-chart-5/5 border-chart-5/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Variables Demográficas</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { variable: 'Edad', icon: Calendar, desc: 'Generaciones y ciclos de vida' },
                    { variable: 'Sexo', icon: Users, desc: 'Diferencias de género' },
                    { variable: 'Ingresos', icon: DollarSign, desc: 'Poder adquisitivo' },
                    { variable: 'Educación', icon: GraduationCap, desc: 'Nivel educativo' },
                    { variable: 'Ocupación', icon: Briefcase, desc: 'Profesión y trabajo' },
                    { variable: 'Familia', icon: Home, desc: 'Tamaño y ciclo familiar' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-chart-5/10 rounded-lg">
                      <item.icon className="w-5 h-5 text-chart-5" />
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.variable}</span>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Ventajas</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• Este tipo de segmentación es una de las más utilizadas</li>
                      <li>• Permite identificar con facilidad grupos de consumidores</li>
                      <li>• Datos fáciles de obtener y medir</li>
                      <li>• Segmentos claramente definidos</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="flex items-center gap-4 mb-6">
                  <Package className="w-8 h-8 text-chart-2" />
                  <h4 className="font-bold text-foreground">Ejemplo: Shampoo</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-chart-2/10 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Segmento Económico</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Target:</span> Una marca de shampoo económico puede enfocarse en familias de ingresos medios y bajos
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Estrategia:</span> Precio accesible, envases grandes, distribución masiva
                    </p>
                  </div>
                  
                  <div className="bg-primary/10 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Segmento Premium</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Target:</span> Mientras que una línea premium apunta a adultos jóvenes con mayor poder adquisitivo
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Estrategia:</span> Ingredientes naturales, packaging elegante, canales selectivos
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <div className="text-2xl font-bold text-primary mb-1">18-35</div>
                  <div className="text-xs text-muted-foreground">Millennials</div>
                </Card>
                
                <Card className="p-4 text-center bg-gradient-to-br from-chart-2/5 to-chart-2/10 border-chart-2/20">
                  <div className="text-2xl font-bold text-chart-2 mb-1">36-55</div>
                  <div className="text-xs text-muted-foreground">Gen X</div>
                </Card>
                
                <Card className="p-4 text-center bg-gradient-to-br from-chart-3/5 to-chart-3/10 border-chart-3/20">
                  <div className="text-2xl font-bold text-chart-3 mb-1">55+</div>
                  <div className="text-xs text-muted-foreground">Boomers</div>
                </Card>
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
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={23} />
          
          <div className="text-center space-y-8 mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Segmentación Geográfica
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Por su parte, la segmentación geográfica divide el mercado según la ubicación física de los consumidores. Las empresas pueden clasificar a sus clientes por país, región, clima, tamaño de ciudad, densidad poblacional o zona geográfica (costa, sierra, selva, etc.).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
            <div className="space-y-6">
              {/* Imagen de segmentación geográfica */}
              <div className="flex justify-center mb-6">
                <div className="relative w-full max-w-md h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src={geograsegImage} 
                    alt="Segmentación geográfica" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                      <p className="text-sm font-medium text-gray-800">Variables Geográficas</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="p-8 bg-gradient-to-br from-orange-50/50 to-orange-100/30 border-orange-200/50">
                <div className="flex items-center gap-4 mb-6">
                  <Sun className="w-8 h-8 text-orange-500" />
                  <h4 className="font-bold text-foreground">Ejemplo: Protector Solar</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-orange-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Regiones Cálidas y Costeras</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Enfoque:</span> Una marca de protector solar se concentrará principalmente en regiones cálidas y costeras
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Distribución:</span> Productos con alto FPS, resistentes al agua
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-amber-50/50 to-amber-100/30 border-amber-200/50">
                <div className="flex items-center gap-4 mb-6">
                  <Coffee className="w-8 h-8 text-amber-600" />
                  <h4 className="font-bold text-foreground">Ejemplo: Bebidas Calientes</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-amber-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Zonas Frías o de Altura</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Enfoque:</span> Mientras que una empresa de bebidas calientes podría enfocarse en zonas frías o de altura
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Productos:</span> Café, té, chocolate caliente
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Variables Geográficas</h3>
                <div className="space-y-4">
                  {[
                    { variable: 'País', icon: Globe, desc: 'Diferencias culturales y económicas nacionales' },
                    { variable: 'Región', icon: MapPin, desc: 'Norte, sur, costa, sierra, selva' },
                    { variable: 'Clima', icon: Thermometer, desc: 'Tropical, templado, frío, húmedo, seco' },
                    { variable: 'Tamaño de Ciudad', icon: Building2, desc: 'Metropolitana, grande, mediana, pequeña' },
                    { variable: 'Densidad', icon: Users, desc: 'Urbana, suburbana, rural' },
                    { variable: 'Zona Geográfica', icon: Compass, desc: 'Costa, sierra, selva, frontera' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.variable}:</span>
                        <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center bg-gradient-to-br from-orange-50/50 to-orange-100/30 border-orange-200/50">
                  <Sun className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-foreground">Costa</div>
                  <div className="text-xs text-muted-foreground">Cálido</div>
                </Card>
                
                <Card className="p-4 text-center bg-gradient-to-br from-green-50/50 to-green-100/30 border-green-200/50">
                  <TreePine className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-foreground">Sierra</div>
                  <div className="text-xs text-muted-foreground">Templado</div>
                </Card>
                
                <Card className="p-4 text-center bg-gradient-to-br from-emerald-50/50 to-emerald-100/30 border-emerald-200/50">
                  <TreePine className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  <div className="text-sm font-semibold text-foreground">Selva</div>
                  <div className="text-xs text-muted-foreground">Húmedo</div>
                </Card>
              </div>

              <Card className="p-6 bg-gradient-to-br from-chart-2/5 to-chart-2/10 border-chart-2/20">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-2">Utilidad</h4>
                  <p className="text-sm text-muted-foreground">
                    Este tipo de segmentación es útil porque las condiciones geográficas influyen en los hábitos de compra y consumo.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },  {
   
 id: 24,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={24} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Segmentación Psicográfica
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              La segmentación psicográfica considera aspectos más profundos del consumidor, relacionados con su personalidad, valores, intereses y estilo de vida. Aquí se analizan factores como la clase social, el modo de vida (moderno, tradicional, saludable, ecológico, entre otros) y las motivaciones personales.
            </p>
            
            {/* Imagen de segmentación psicográfica */}
            <div className="flex justify-center mb-8">
              <div className="relative w-96 h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={psicosegImage} 
                  alt="Segmentación psicográfica" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">Variables Psicográficas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Variables Psicográficas</h3>
                <div className="space-y-4">
                  {[
                    { variable: 'Clase Social', icon: TrendingUp, desc: 'Posición socioeconómica y estatus' },
                    { variable: 'Estilo de Vida', icon: Heart, desc: 'Moderno, tradicional, saludable, ecológico' },
                    { variable: 'Personalidad', icon: UserCircle, desc: 'Extrovertido, conservador, aventurero' },
                    { variable: 'Valores', icon: Star, desc: 'Familia, éxito, sostenibilidad, autenticidad' },
                    { variable: 'Intereses', icon: Eye, desc: 'Deportes, arte, tecnología, viajes' },
                    { variable: 'Motivaciones', icon: Zap, desc: 'Logro, pertenencia, autoexpresión' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-chart-3/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-chart-3" />
                      </div>
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.variable}:</span>
                        <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-chart-4/5 to-chart-4/10 border-chart-4/20">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-6 h-6 text-chart-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground mb-2">Ventaja Competitiva</h4>
                    <p className="text-sm text-muted-foreground">
                      Este tipo de segmentación permite a las marcas conectar emocionalmente con sus consumidores.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 bg-gradient-to-br from-blue-50/50 to-blue-100/30 border-blue-200/50">
                <div className="flex items-center gap-4 mb-6">
                  <Sparkles className="w-8 h-8 text-blue-500" />
                  <h4 className="font-bold text-foreground">Ejemplo: Agua Premium</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Target Psicográfico</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Perfil:</span> Una marca de agua premium puede dirigirse a personas que valoran la salud, el bienestar y el consumo responsable
                    </p>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Valores:</span> Sostenibilidad, pureza, calidad de vida
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Imagen:</span> Proyectando una imagen natural y sostenible
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { lifestyle: 'Saludable', icon: Heart, desc: 'Ejercicio, alimentación natural' },
                  { lifestyle: 'Ecológico', icon: TreePine, desc: 'Sostenibilidad, medio ambiente' },
                  { lifestyle: 'Moderno', icon: Smartphone, desc: 'Tecnología, innovación' },
                  { lifestyle: 'Tradicional', icon: Home, desc: 'Familia, valores clásicos' }
                ].map((item, i) => (
                  <Card key={i} className="p-4 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                    <item.icon className="w-8 h-8 text-chart-3 mx-auto mb-2" />
                    <div className="text-sm font-semibold text-foreground mb-1">{item.lifestyle}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-2">Conexión Emocional</h4>
                  <p className="text-sm text-muted-foreground">
                    Las marcas pueden crear narrativas que resuenen con los valores y aspiraciones de cada segmento psicográfico.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 25,
    content: (
      <InteractiveSlide />
    ),
  },

  {
    id: 26,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={26} />
          
          <div className="text-center space-y-8 mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Segmentación por Comportamiento
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Finalmente, la segmentación por comportamiento o conductual se enfoca en las acciones y patrones de consumo de los clientes. Incluye variables como la frecuencia de compra, la lealtad hacia la marca, los beneficios buscados (precio, calidad, conveniencia, sabor, entre otros) y la ocasión de uso del producto.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
            <div className="space-y-8">
              {/* Imagen de segmentación por comportamiento */}
              <div className="flex justify-center mb-6">
                <div className="relative w-full max-w-md h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src={behaviorImage} 
                    alt="Segmentación por comportamiento" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                      <p className="text-sm font-medium text-gray-800">Variables Conductuales</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="p-8 bg-gradient-to-br from-chart-4/10 to-chart-4/5 border-chart-4/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Variables Conductuales</h3>
                <div className="space-y-4">
                  {[
                    { variable: 'Frecuencia de Compra', icon: Calendar, desc: 'Diaria, semanal, mensual, ocasional' },
                    { variable: 'Lealtad a la Marca', icon: Heart, desc: 'Leal, ocasional, cambiante, sin lealtad' },
                    { variable: 'Beneficios Buscados', icon: Target, desc: 'Precio, calidad, conveniencia, sabor' },
                    { variable: 'Ocasión de Uso', icon: Clock, desc: 'Regular, especial, emergencia, regalo' },
                    { variable: 'Tasa de Uso', icon: BarChart3, desc: 'Usuario intensivo, medio, ligero, no usuario' },
                    { variable: 'Etapa del Comprador', icon: ArrowRight, desc: 'Conocimiento, interés, compra, recompra' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-chart-4/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-chart-4" />
                      </div>
                      <div>
                        <span className="font-medium text-foreground text-sm">{item.variable}:</span>
                        <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 bg-gradient-to-br from-orange-50/50 to-orange-100/30 border-orange-200/50">
                <div className="flex items-center gap-4 mb-6">
                  <Utensils className="w-8 h-8 text-orange-500" />
                  <h4 className="font-bold text-foreground">Ejemplo: Snacks</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-orange-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Consumo Diario</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Perfil:</span> Una marca de snacks puede diferenciar entre quienes compran para consumo diario
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Estrategia:</span> Packs familiares, precios competitivos, disponibilidad constante
                    </p>
                  </div>
                  
                  <div className="bg-purple-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Ocasiones Especiales</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Perfil:</span> Y quienes lo hacen para ocasiones especiales, como reuniones o eventos
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Estrategia:</span> Presentaciones premium, variedad, packaging atractivo
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { behavior: 'Usuario Intensivo', icon: Flame, desc: 'Compra frecuente' },
                  { behavior: 'Usuario Medio', icon: BarChart3, desc: 'Compra regular' },
                  { behavior: 'Usuario Ligero', icon: Snowflake, desc: 'Compra ocasional' },
                  { behavior: 'No Usuario', icon: Clock, desc: 'No compra' }
                ].map((item, i) => (
                  <Card key={i} className="p-4 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                    <item.icon className="w-8 h-8 text-chart-4 mx-auto mb-2" />
                    <div className="text-sm font-semibold text-foreground mb-1">{item.behavior}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-2">Utilidad Estratégica</h4>
                  <p className="text-sm text-muted-foreground">
                    Esta segmentación es especialmente útil para identificar cómo y por qué los consumidores eligen ciertos productos.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },  
// EXPOSITOR 6 - Slides 26-30: Factores sociales y de grupo detallados
  {
    id: 26,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={27} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-3/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Expositor 6</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-3 to-chart-2 bg-clip-text text-transparent">
                  Factores Sociales y de Grupo
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Grupo de referencia, familia y unidad familiar
              </p>
            </div>

            <Card className="p-8 max-w-4xl mx-auto bg-gradient-to-br from-primary/10 to-chart-3/10 border-primary/20">
              <div className="flex items-start gap-4">
                <Network className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div className="text-left">
                  <h3 className="font-bold text-xl text-foreground mb-4">Influencia Social en las Compras</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Los factores sociales y de grupo tienen una gran influencia en el proceso de decisión de compra del consumidor. Ninguna persona compra de manera completamente individual, ya que nuestras decisiones están influenciadas por las personas y grupos con los que convivimos o con los que nos identificamos.
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Network, title: 'Grupo de Referencia', desc: 'Influencia directa e indirecta', color: 'primary' },
                { icon: Home, title: 'La Familia', desc: 'Grupo más influyente', color: 'chart-2' },
                { icon: Users, title: 'Unidad Familiar', desc: 'Convivencia y decisiones', color: 'chart-3' }
              ].map((factor, i) => (
                <Card key={i} className="p-6 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-16 h-16 rounded-2xl bg-${factor.color}/10 flex items-center justify-center mx-auto mb-4`}>
                    <factor.icon className={`w-8 h-8 text-${factor.color}`} />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">{factor.title}</h3>
                  <p className="text-sm text-muted-foreground">{factor.desc}</p>
                </Card>
              ))}
            </div>

            <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
              <p className="text-muted-foreground text-center">
                Entre estos factores se destacan el grupo de referencia, la familia y la unidad familiar como los principales influenciadores en el comportamiento del consumidor.
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 27,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-10 px-8">
          <SlideNumber number={28} />
          
          <div className="text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Grupos de Referencia
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              El grupo de referencia es aquel conjunto de personas que influye directa o indirectamente en las actitudes, valores, opiniones y comportamientos de un individuo. Estos grupos sirven como guía para formar gustos, hábitos y estilos de vida.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="space-y-8">
              <Card className="p-8 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Tipos de Grupos de Referencia</h3>
                <div className="space-y-4">
                  {[
                    { 
                      type: 'Grupos Primarios', 
                      icon: Users, 
                      desc: 'Son aquellos con los que el individuo mantiene una relación directa y frecuente, como la familia, los amigos o los compañeros de trabajo',
                      color: 'primary'
                    },
                    { 
                      type: 'Grupos Secundarios', 
                      icon: Building2, 
                      desc: 'En cambio, los grupos secundarios tienen un contacto menos constante, como asociaciones, clubes o comunidades en redes sociales',
                      color: 'chart-2'
                    },
                    { 
                      type: 'Grupos de Aspiración', 
                      icon: Star, 
                      desc: 'También se habla de grupos de aspiración, que son aquellos a los que una persona desea pertenecer',
                      color: 'chart-3'
                    },
                    { 
                      type: 'Grupos Disociativos', 
                      icon: ArrowRight, 
                      desc: 'Y grupos disociativos, de los cuales una persona busca diferenciarse',
                      color: 'chart-4'
                    }
                  ].map((group, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-background/50 rounded-lg border border-border/30">
                      <div className={`w-10 h-10 rounded-xl bg-${group.color}/10 flex items-center justify-center flex-shrink-0`}>
                        <group.icon className={`w-5 h-5 text-${group.color}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">{group.type}</h4>
                        <p className="text-sm text-muted-foreground">{group.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-8 bg-gradient-to-br from-blue-50/50 to-blue-100/30 border-blue-200/50">
                <div className="flex items-center gap-4 mb-6">
                  <Package className="w-8 h-8 text-blue-500" />
                  <h4 className="font-bold text-foreground">Ejemplo Práctico</h4>
                </div>
                <div className="space-y-4">
                  <div className="bg-blue-100/50 p-4 rounded-lg">
                    <h5 className="font-semibold text-foreground mb-2">Joven Deportista</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Situación:</span> Por ejemplo, un joven que desea formar parte de un grupo de deportistas puede empezar a comprar ropa y accesorios de marcas deportivas reconocidas, como Nike o Adidas
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Objetivo:</span> Para sentirse identificado con ese grupo
                    </p>
                  </div>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { influence: 'Informativa', icon: Info, desc: 'Proporciona información sobre productos' },
                  { influence: 'Normativa', icon: Shield, desc: 'Establece normas de comportamiento' },
                  { influence: 'Identificación', icon: UserCircle, desc: 'Modelo a seguir o imitar' },
                  { influence: 'Comparativa', icon: BarChart3, desc: 'Punto de referencia para evaluar' }
                ].map((item, i) => (
                  <Card key={i} className="p-4 text-center bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                    <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <div className="text-sm font-semibold text-foreground mb-1">{item.influence}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </Card>
                ))}
              </div>

              <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-2">Impacto en Marketing</h4>
                  <p className="text-sm text-muted-foreground">
                    Las marcas utilizan influencers y embajadores para aprovechar la influencia de los grupos de referencia en las decisiones de compra.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 28,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center px-8 py-6">
          <SlideNumber number={29} />
          
          {/* Título compacto */}
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              La Familia como Influenciador
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              El grupo más influyente en el comportamiento del consumidor
            </p>
          </div>

          {/* Layout horizontal optimizado */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto h-full items-start">
            
            {/* Columna 1: Imagen principal */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-full max-w-sm h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={familyImage} 
                  alt="La familia como influenciador" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">Influencia Familiar</p>
                  </div>
                </div>
              </div>
              
              <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20 w-full">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-chart-3 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-foreground mb-2 text-sm">Transmisión Generacional</h4>
                    <p className="text-xs text-muted-foreground">
                      Los patrones de consumo se transmiten de generación en generación.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Columna 2: Aspectos que transmite */}
            <div className="space-y-4">
              <Card className="p-6 bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="flex items-center gap-3 mb-4">
                  <Home className="w-6 h-6 text-chart-2" />
                  <h3 className="font-bold text-foreground text-lg">Aspectos que Transmite</h3>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4">
                  La familia enseña valores, hábitos y preferencias desde temprana edad.
                </p>
                
                <div className="space-y-3">
                  {[
                    'Valores y creencias sobre el consumo',
                    'Preferencias de marca y productos',
                    'Hábitos de compra y ahorro',
                    'Criterios de calidad y precio',
                    'Comportamientos de consumo responsable'
                  ].map((aspect, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-chart-2 mt-2 flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{aspect}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Columna 3: Roles en la decisión */}
            <div className="space-y-4">
              <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <h3 className="font-bold text-foreground mb-4 text-lg">Roles en la Decisión</h3>
                <div className="space-y-3">
                  {[
                    { role: 'Iniciador', icon: Lightbulb, desc: 'Propone la compra' },
                    { role: 'Influenciador', icon: Users, desc: 'Da opinión o aconseja' },
                    { role: 'Decisor', icon: CheckCircle, desc: 'Tiene la última palabra' },
                    { role: 'Comprador', icon: ShoppingCart, desc: 'Realiza la transacción' },
                    { role: 'Usuario', icon: UserCircle, desc: 'Utiliza el producto' }
                  ].map((role, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <role.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{role.role}</h4>
                        <p className="text-xs text-muted-foreground">{role.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 29,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center px-8 py-6">
          <SlideNumber number={30} />
          
          {/* Título compacto */}
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              Unidad Familiar
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Diferentes estructuras familiares y sus patrones de consumo
            </p>
          </div>

          {/* Layout horizontal optimizado */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto h-full items-start">
            
            {/* Columna 1: Imagen principal */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={unityImage} 
                  alt="Unidad familiar" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2">
                    <p className="text-sm font-medium text-gray-800">Unidad Familiar</p>
                  </div>
                </div>
              </div>
              
              <Card className="p-4 bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20 w-full">
                <div className="text-center">
                  <Users className="w-8 h-8 text-chart-3 mx-auto mb-2" />
                  <h4 className="font-bold text-foreground mb-2 text-sm">Características</h4>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p>• Convivencia en hogar</p>
                    <p>• Decisiones compartidas</p>
                    <p>• Presupuesto conjunto</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Columnas 2-4: Tipos de familia */}
            {[
              { 
                type: 'Tradicionales', 
                icon: Home, 
                desc: 'Padre, madre e hijos',
                characteristics: 'Decisiones compartidas, presupuesto familiar conjunto',
                color: 'chart-2'
              },
              { 
                type: 'Monoparentales', 
                icon: UserCircle, 
                desc: 'Un solo padre o madre',
                characteristics: 'Decisiones más rápidas, presupuesto más ajustado',
                color: 'chart-3'
              },
              { 
                type: 'Parejas sin Hijos', 
                icon: Heart, 
                desc: 'Dos adultos conviviendo',
                characteristics: 'Mayor poder adquisitivo, decisiones de pareja',
                color: 'chart-4'
              }
            ].map((family, i) => (
              <div key={i} className="space-y-4">
                <Card className={`p-6 bg-gradient-to-br from-${family.color}/10 to-${family.color}/5 border-${family.color}/20`}>
                  <div className="text-center space-y-4">
                    <div className={`w-12 h-12 rounded-xl bg-${family.color}/20 flex items-center justify-center mx-auto`}>
                      <family.icon className={`w-6 h-6 text-${family.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-2 text-sm">{family.type}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{family.desc}</p>
                      <div className="bg-background/50 p-3 rounded-lg">
                        <p className="text-xs text-muted-foreground">{family.characteristics}</p>
                      </div>
                    </div>
                  </div>
                </Card>
                
                {/* Ejemplo de consumo */}
                <Card className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <div className="text-center">
                    <h5 className="font-semibold text-foreground text-xs mb-2">Patrón de Consumo</h5>
                    {i === 0 && (
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>• Productos familiares</p>
                        <p>• Compras planificadas</p>
                        <p>• Enfoque en seguridad</p>
                      </div>
                    )}
                    {i === 1 && (
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>• Productos prácticos</p>
                        <p>• Decisiones rápidas</p>
                        <p>• Presupuesto ajustado</p>
                      </div>
                    )}
                    {i === 2 && (
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>• Productos premium</p>
                        <p>• Experiencias y viajes</p>
                        <p>• Mayor poder adquisitivo</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Slide>
    ),
  },

  {
    id: 31,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={30} />
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />
          
          <div className="relative z-10 text-center space-y-16 max-w-6xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <CheckCircle className="w-6 h-6 text-primary" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Conclusión</span>
              </div>

              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercados
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Una estrategia integral para comprender y satisfacer las necesidades del consumidor
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { 
                  title: 'Factores de Decisión', 
                  desc: 'Informativos, sociales y de grupo',
                  icon: Brain,
                  color: 'primary',
                  slides: '1-5'
                },
                { 
                  title: 'Mercados Industriales', 
                  desc: 'Variables geográficas y organizacionales',
                  icon: Building2,
                  color: 'chart-2',
                  slides: '6-10'
                },
                { 
                  title: 'Factores Psicológicos', 
                  desc: 'Motivación, percepción y personalidad',
                  icon: Heart,
                  color: 'chart-3',
                  slides: '11-15'
                },
                { 
                  title: 'Factores Situacionales', 
                  desc: 'Cuándo, dónde y cómo compran',
                  icon: MapPin,
                  color: 'chart-4',
                  slides: '16-20'
                },
                { 
                  title: 'Consumo Masivo', 
                  desc: 'Segmentación demográfica y geográfica',
                  icon: Package,
                  color: 'chart-5',
                  slides: '21-25'
                },
                { 
                  title: 'Influencia Social', 
                  desc: 'Grupos de referencia y familia',
                  icon: Users,
                  color: 'primary',
                  slides: '26-30'
                }
              ].map((topic, i) => (
                <Card key={i} className="p-4 space-y-3 bg-gradient-to-br from-background/50 to-background/30 border-border/30">
                  <div className={`w-12 h-12 rounded-xl bg-${topic.color}/10 flex items-center justify-center mx-auto`}>
                    <topic.icon className={`w-6 h-6 text-${topic.color}`} />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-sm text-foreground mb-1">{topic.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{topic.desc}</p>
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-background/50 border border-border/30">
                      <span className="text-xs font-mono text-muted-foreground">{topic.slides}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-chart-2/10 border-0">
              <div className="text-center space-y-3">
                <h3 className="font-serif text-xl font-bold text-foreground">Mensaje Final</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  La segmentación de mercados es una herramienta fundamental que permite a las empresas comprender mejor a sus consumidores y crear estrategias de marketing más efectivas.
                </p>
              </div>
            </Card>

            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              <Card className="p-4 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="text-2xl font-bold text-primary mb-1">30</div>
                <div className="text-xs text-muted-foreground">Slides</div>
              </Card>
              
              <Card className="p-4 text-center bg-gradient-to-br from-chart-2/10 to-chart-2/5 border-chart-2/20">
                <div className="text-2xl font-bold text-chart-2 mb-1">6</div>
                <div className="text-xs text-muted-foreground">Expositores</div>
              </Card>
              
              <Card className="p-4 text-center bg-gradient-to-br from-chart-3/10 to-chart-3/5 border-chart-3/20">
                <div className="text-2xl font-bold text-chart-3 mb-1">100%</div>
                <div className="text-xs text-muted-foreground">Completo</div>
              </Card>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide QR Interactivo - Slide 31
  {
    id: 31,
    content: <InteractiveQRSlide />,
  },
];