import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight, Zap, Brain, Eye, BookOpen, Star, Globe, BarChart3, Calendar, GraduationCap, Info, Megaphone, Smartphone, DollarSign, Thermometer, Sparkles, QrCode, Wrench, Package } from 'lucide-react';
import Slide from './Slide';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import QRCode from 'qrcode';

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

// Componente para el número de slide elegante
const SlideNumber = ({ number }: { number: number }) => (
  <div className="absolute top-8 right-8 z-50">
    <div className="bg-background/90 backdrop-blur-md border border-border/50 rounded-2xl px-4 py-2 shadow-lg">
      <span className="text-sm font-mono text-muted-foreground font-medium">
        {number.toString().padStart(2, '0')}
      </span>
    </div>
  </div>
);

// Componente para estadísticas destacadas
const StatCard = ({ value, label, icon: Icon, color = "primary" }: { 
  value: string; 
  label: string; 
  icon: any; 
  color?: string;
}) => (
  <div className="text-center group">
    <div className={`w-20 h-20 rounded-2xl bg-${color}/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
      <Icon className={`w-10 h-10 text-${color}`} />
    </div>
    <div className="text-3xl font-bold text-foreground mb-2">{value}</div>
    <div className="text-sm text-muted-foreground font-medium">{label}</div>
  </div>
);

// Componente para características destacadas
const FeatureCard = ({ title, description, icon: Icon, color = "primary", stats }: { 
  title: string; 
  description: string; 
  icon: any; 
  color?: string;
  stats?: string[];
}) => (
  <ElegantCard variant="highlight" className="p-8 group hover:scale-105 transition-all duration-300">
    <div className="flex items-start gap-4 mb-6">
      <IconWithBackground icon={Icon} className={`bg-${color}/10`} />
      <div className="flex-1">
        <h3 className="font-display text-2xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
    {stats && (
      <div className="space-y-2">
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className={`w-2 h-2 rounded-full bg-${color}/50`} />
            <span>{stat}</span>
          </div>
        ))}
      </div>
    )}
  </ElegantCard>
);

// Componente para gráficos de barras simples
const BarChart = ({ data, title }: { data: { label: string; value: number; color: string }[]; title: string }) => (
  <div className="space-y-4">
    <h4 className="font-semibold text-foreground">{title}</h4>
    <div className="space-y-3">
      {data.map((item, i) => (
        <div key={i} className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{item.label}</span>
            <span className="font-medium">{item.value}%</span>
          </div>
          <div className="w-full bg-muted/20 rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r from-${item.color} to-${item.color}/80 rounded-full transition-all duration-1000 ease-out`}
              style={{ width: `${item.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Componente para timeline
const Timeline = ({ items }: { items: { title: string; description: string; icon: any }[] }) => (
  <div className="relative">
    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-chart-2 to-chart-3" />
    <div className="space-y-8">
      {items.map((item, i) => (
        <div key={i} className="relative flex items-start gap-6">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 z-10">
            <item.icon className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 pb-8">
            <h4 className="font-semibold text-foreground mb-2">{item.title}</h4>
            <p className="text-muted-foreground text-sm">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Componente para títulos de sección elegantes
const SectionTitle = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight ${className}`}>
    {children}
  </h2>
);

// Componente para subtítulos
const SectionSubtitle = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-lg md:text-xl text-muted-foreground leading-relaxed font-light ${className}`}>
    {children}
  </p>
);

// Componente para cards elegantes
const ElegantCard = ({ children, className = '', variant = 'default' }: { 
  children: React.ReactNode; 
  className?: string; 
  variant?: 'default' | 'highlight' | 'minimal';
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'highlight':
        return 'bg-gradient-to-br from-primary/5 via-background to-chart-2/5 border-primary/20 shadow-xl';
      case 'minimal':
        return 'bg-background/50 backdrop-blur-sm border-border/30 shadow-lg';
      default:
        return 'bg-card/80 backdrop-blur-sm border-border/50 shadow-xl';
    }
  };

  return (
    <Card className={`${getVariantClasses()} ${className}`}>
      {children}
    </Card>
  );
};

// Componente para iconos con fondo
const IconWithBackground = ({ 
  icon: Icon, 
  className = '', 
  iconClassName = '',
  size = 'lg'
}: { 
  icon: any; 
  className?: string; 
  iconClassName?: string;
  size?: 'sm' | 'md' | 'lg';
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-2xl bg-primary/10 flex items-center justify-center ${className}`}>
      <Icon className={`${sizeClasses[size].replace('w-', 'w-').replace('h-', 'h-').replace('16', '8').replace('12', '6').replace('8', '4')} text-primary ${iconClassName}`} />
    </div>
  );
};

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
        <SlideNumber number={25} />
        
        {/* Fondo sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />
        
        {/* Contenido principal */}
        <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto px-8">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <QrCode className="w-8 h-8 text-primary" />
              <span className="font-mono text-lg uppercase tracking-wider text-primary font-semibold">Interacción en Vivo</span>
            </div>
            
            <SectionTitle>
              <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                ¡Participa Ahora!
              </span>
            </SectionTitle>
            
            <SectionSubtitle>
              Escanea el código QR y envía una palabra relacionada con marketing
            </SectionSubtitle>
          </div>

          {/* Código QR */}
          <div className="flex justify-center">
            <ElegantCard variant="highlight" className="p-8">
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
            </ElegantCard>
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
  // Slide 1 - Título Principal
  {
    id: 1,
    content: (
      <Slide variant="centered">
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          <SlideNumber number={1} />
          
          {/* Fondo enriquecido con elementos decorativos */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-chart-2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-10 w-24 h-24 bg-chart-3/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
          
          {/* Contenido principal */}
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            {/* Hero section enriquecido */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-base uppercase tracking-wider text-primary font-semibold">Presentación Académica</span>
                <div className="w-1 h-1 rounded-full bg-chart-2 animate-ping" />
              </div>
              
              <SectionTitle>
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Segmentación de Mercados
                </span>
              </SectionTitle>
              
              <SectionSubtitle className="text-xl md:text-2xl">
                Variables Estratégicas y Comportamiento del Consumidor
              </SectionSubtitle>

              {/* Línea decorativa */}
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-primary" />
                <div className="w-2 h-2 rounded-full bg-chart-2" />
                <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-chart-3" />
              </div>
            </div>

            {/* Feature cards enriquecidas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-24">
              <ElegantCard variant="highlight" className="group relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="p-12 space-y-8">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={globalMap}
                      alt="Red empresarial global"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-mono text-foreground">B2B Markets</span>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <IconWithBackground icon={Building2} />
                      <h3 className="font-display text-3xl font-bold text-foreground">Mercados Industriales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Análisis profundo de variables clave para la segmentación efectiva en entornos B2B, 
                      considerando ubicación, tipo de organización, tamaño y uso del producto.
                    </p>
                    
                    {/* Estadísticas adicionales */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-3 bg-primary/5 rounded-xl">
                        <div className="text-2xl font-bold text-primary">4</div>
                        <div className="text-xs text-muted-foreground">Variables Clave</div>
                      </div>
                      <div className="text-center p-3 bg-chart-2/5 rounded-xl">
                        <div className="text-2xl font-bold text-chart-2">85%</div>
                        <div className="text-xs text-muted-foreground">Efectividad</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ElegantCard>

              <ElegantCard variant="highlight" className="group relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 rounded-full bg-chart-2/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-chart-2" />
                  </div>
                </div>
                <div className="p-12 space-y-8">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={friendsGroup}
                      alt="Factores sociales en el comportamiento del consumidor"
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-mono text-foreground">Social Factors</span>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <IconWithBackground icon={Users} />
                      <h3 className="font-display text-3xl font-bold text-foreground">Factores Sociales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      Comprensión profunda de los grupos de referencia, la influencia familiar y los 
                      factores psicológicos que determinan el comportamiento del consumidor.
                    </p>
                    
                    {/* Estadísticas adicionales */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-3 bg-chart-2/5 rounded-xl">
                        <div className="text-2xl font-bold text-chart-2">6</div>
                        <div className="text-xs text-muted-foreground">Factores</div>
                      </div>
                      <div className="text-center p-3 bg-chart-3/5 rounded-xl">
                        <div className="text-2xl font-bold text-chart-3">92%</div>
                        <div className="text-xs text-muted-foreground">Influencia</div>
                      </div>
                    </div>
                  </div>
                </div>
              </ElegantCard>
            </div>

            {/* Bottom stats enriquecidas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              {[
                { number: '21', label: 'Slides Totales', icon: BookOpen, color: 'primary' },
                { number: '4', label: 'Temas Principales', icon: Layers, color: 'chart-2' },
                { number: '2', label: 'Enfoques Clave', icon: Target, color: 'chart-3' },
              ].map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>

            {/* Elementos decorativos adicionales */}
            <div className="flex items-center justify-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Interactivo</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-muted-foreground" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
                <span>Responsive</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-muted-foreground" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-chart-3 animate-pulse" />
                <span>Profesional</span>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 2 - Variables de Segmentación Industrial
  {
    id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={2} />
          
          {/* Fondo enriquecido */}
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-chart-2/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-chart-3/5 rounded-full blur-2xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content enriquecido */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-2/10 border border-chart-2/20">
                    <div className="w-2 h-2 rounded-full bg-chart-2 animate-pulse" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Tema 3.5</span>
                    <div className="w-1 h-1 rounded-full bg-primary animate-ping" />
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                      Variables de Segmentación Industrial
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    La segmentación de mercados industriales permite dividir a las empresas compradoras
                    en grupos con características y necesidades similares, optimizando estrategias comerciales
                    y maximizando resultados.
                  </SectionSubtitle>

                  {/* Estadísticas destacadas */}
                  <div className="grid grid-cols-3 gap-4 py-4">
                    <div className="text-center p-4 bg-chart-2/5 rounded-xl">
                      <div className="text-2xl font-bold text-chart-2">4</div>
                      <div className="text-xs text-muted-foreground">Variables</div>
                    </div>
                    <div className="text-center p-4 bg-primary/5 rounded-xl">
                      <div className="text-2xl font-bold text-primary">85%</div>
                      <div className="text-xs text-muted-foreground">Precisión</div>
                    </div>
                    <div className="text-center p-4 bg-chart-3/5 rounded-xl">
                      <div className="text-2xl font-bold text-chart-3">40%</div>
                      <div className="text-xs text-muted-foreground">ROI</div>
                    </div>
                  </div>
                </div>

                {/* Variables principales enriquecidas */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-2xl font-bold text-foreground">Variables Clave</h3>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-chart-2" />
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <div className="w-2 h-2 rounded-full bg-chart-3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: MapPin, title: 'Ubicación', desc: 'Geografía y proximidad', stats: ['Región', 'País', 'Ciudad'], color: 'primary' },
                      { icon: Building2, title: 'Tipo de Organización', desc: 'Sector y estructura', stats: ['Manufactura', 'Servicios', 'Retail'], color: 'chart-2' },
                      { icon: TrendingUp, title: 'Tamaño', desc: 'Volumen y recursos', stats: ['Micro', 'Pequeña', 'Mediana', 'Grande'], color: 'chart-3' },
                      { icon: Target, title: 'Uso del Producto', desc: 'Aplicación específica', stats: ['Final', 'Componente', 'Herramienta'], color: 'chart-4' }
                    ].map((variable, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6 group hover:scale-105 transition-all duration-300">
                        <div className="flex items-start gap-4">
                          <IconWithBackground icon={variable.icon} size="md" className={`bg-${variable.color}/10`} />
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-2">{variable.title}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{variable.desc}</p>
                            <div className="flex flex-wrap gap-1">
                              {variable.stats.map((stat, j) => (
                                <span key={j} className="text-xs bg-muted/50 px-2 py-1 rounded-full">
                                  {stat}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen enriquecida */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden group">
                  <div className="relative">
                    <img
                      src={businessMeeting}
                      alt="Reunión de negocios B2B"
                      className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-mono text-foreground">B2B Strategy</span>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-chart-2/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-xs font-mono text-white">Industrial</span>
                    </div>
                  </div>
                  
                  {/* Información adicional sobre la imagen */}
                  <div className="p-6 space-y-4">
                    <h4 className="font-semibold text-foreground">Estrategia B2B</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-chart-2" />
                        <span>Análisis de mercado objetivo</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span>Identificación de segmentos</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-chart-3" />
                        <span>Desarrollo de estrategias</span>
                      </div>
                    </div>
                  </div>
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 3 - Ubicación Geográfica
  {
    id: 3,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={3} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={globalMap}
                    alt="Mapa global de mercados"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>

              {/* Right content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Variable 1</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                      Ubicación Geográfica
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    La proximidad geográfica influye en costos de distribución, 
                    regulaciones locales y preferencias culturales del mercado.
                  </SectionSubtitle>
                </div>

                {/* Características */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Consideraciones Clave</h3>
                  <div className="space-y-4">
                    {[
                      'Costos de transporte y logística',
                      'Regulaciones y normativas locales',
                      'Preferencias culturales y lingüísticas',
                      'Infraestructura y accesibilidad',
                      'Competencia local y barreras de entrada'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-muted-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 4 - Tipo de Organización
  {
    id: 4,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={4} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-3/10 border border-chart-3/20">
                    <div className="w-2 h-2 rounded-full bg-chart-3" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-3 font-semibold">Variable 2</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-3 to-primary bg-clip-text text-transparent">
                      Tipo de Organización
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    Diferentes sectores industriales tienen necesidades, procesos de compra 
                    y estructuras organizacionales únicas que requieren enfoques específicos.
                  </SectionSubtitle>
                </div>

                {/* Sectores industriales */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Sectores Clave</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Building2, title: 'Manufactura', desc: 'Producción industrial' },
                      { icon: ShoppingCart, title: 'Retail', desc: 'Comercio minorista' },
                      { icon: Heart, title: 'Salud', desc: 'Sector sanitario' },
                      { icon: GraduationCap, title: 'Educación', desc: 'Instituciones académicas' }
                    ].map((sector, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="flex items-start gap-4">
                          <IconWithBackground icon={sector.icon} size="md" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{sector.title}</h4>
                            <p className="text-sm text-muted-foreground">{sector.desc}</p>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={businessSectors}
                    alt="Diversidad de sectores empresariales"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 5 - Tamaño de la Organización
  {
    id: 5,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={5} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={smallVsLarge}
                    alt="Comparación entre empresas pequeñas y grandes"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>

              {/* Right content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-4/10 border border-chart-4/20">
                    <div className="w-2 h-2 rounded-full bg-chart-4" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-4 font-semibold">Variable 3</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-4 to-chart-2 bg-clip-text text-transparent">
                      Tamaño de la Organización
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    El tamaño de la empresa determina su capacidad de compra, 
                    procesos de decisión y necesidades específicas de productos y servicios.
                  </SectionSubtitle>
                </div>

                {/* Clasificación por tamaño */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Clasificación por Tamaño</h3>
                  <div className="space-y-4">
                    {[
                      { size: 'Microempresa', employees: '1-10', characteristics: 'Decisiones rápidas, recursos limitados' },
                      { size: 'Pequeña', employees: '11-50', characteristics: 'Estructura simple, enfoque local' },
                      { size: 'Mediana', employees: '51-250', characteristics: 'Procesos formales, crecimiento' },
                      { size: 'Grande', employees: '250+', characteristics: 'Estructura compleja, múltiples departamentos' }
                    ].map((category, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground mb-1">{category.size}</h4>
                            <p className="text-sm text-muted-foreground">{category.employees} empleados</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">{category.characteristics}</p>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 6 - Uso del Producto
  {
    id: 6,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={6} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-5/10 border border-chart-5/20">
                    <div className="w-2 h-2 rounded-full bg-chart-5" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-5 font-semibold">Variable 4</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-5 to-chart-3 bg-clip-text text-transparent">
                      Uso del Producto
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    La aplicación específica del producto determina los requisitos técnicos, 
                    volúmenes de compra y criterios de evaluación de los compradores.
                  </SectionSubtitle>
                </div>

                {/* Tipos de uso */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Tipos de Uso</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { icon: Target, title: 'Uso Final', desc: 'Producto terminado para venta' },
                      { icon: Layers, title: 'Componente', desc: 'Parte de otro producto' },
                      { icon: Wrench, title: 'Herramienta', desc: 'Para procesos internos' },
                      { icon: Package, title: 'Materia Prima', desc: 'Transformación posterior' }
                    ].map((use, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="flex items-start gap-4">
                          <IconWithBackground icon={use.icon} size="md" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{use.title}</h4>
                            <p className="text-sm text-muted-foreground">{use.desc}</p>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={productUsage}
                    alt="Uso de productos en contexto empresarial"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 7 - Factores Sociales del Consumidor
  {
    id: 7,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={7} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="text-center space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-2/10 border border-chart-2/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-chart-2" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Tema 3.6</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                    Factores Sociales del Consumidor
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Los factores sociales influyen significativamente en las decisiones de compra, 
                  moldeando preferencias, comportamientos y patrones de consumo.
                </SectionSubtitle>
              </div>

              {/* Grid de factores */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: Users, title: 'Grupos de Referencia', desc: 'Influencia de pares y líderes de opinión' },
                  { icon: Home, title: 'Familia', desc: 'Roles y dinámicas familiares' },
                  { icon: UserCircle, title: 'Roles Sociales', desc: 'Posición y expectativas sociales' },
                  { icon: Globe, title: 'Cultura', desc: 'Valores y tradiciones culturales' },
                  { icon: TrendingUp, title: 'Clase Social', desc: 'Nivel socioeconómico' },
                  { icon: Heart, title: 'Estilo de Vida', desc: 'Patrones de vida y consumo' }
                ].map((factor, i) => (
                  <ElegantCard key={i} variant="highlight" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                    <IconWithBackground icon={factor.icon} className="mx-auto mb-6" />
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">{factor.title}</h3>
                    <p className="text-muted-foreground">{factor.desc}</p>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 8 - Grupos de Referencia
  {
    id: 8,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={8} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Factor 1</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                      Grupos de Referencia
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    Las personas se ven influenciadas por grupos a los que pertenecen o aspiran pertenecer, 
                    afectando sus decisiones de compra y preferencias de marca.
                  </SectionSubtitle>
                </div>

                {/* Tipos de grupos */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Tipos de Grupos</h3>
                  <div className="space-y-4">
                    {[
                      { type: 'Grupo Primario', desc: 'Familia, amigos cercanos - influencia directa y constante' },
                      { type: 'Grupo Secundario', desc: 'Colegas, asociaciones - influencia ocasional' },
                      { type: 'Grupo Aspiracional', desc: 'Grupos a los que se aspira pertenecer' },
                      { type: 'Grupo Disociativo', desc: 'Grupos que se evitan o rechazan' }
                    ].map((group, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-3 h-3 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{group.type}</h4>
                            <p className="text-sm text-muted-foreground">{group.desc}</p>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={friendsGroup}
                    alt="Grupos de referencia social"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 9 - Influencia Familiar
  {
    id: 9,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={9} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={modernFamily}
                    alt="Dinámicas familiares modernas"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>

              {/* Right content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-2/10 border border-chart-2/20">
                    <div className="w-2 h-2 rounded-full bg-chart-2" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Factor 2</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent">
                      Influencia Familiar
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    La familia es el grupo de referencia más importante, donde se forman valores, 
                    actitudes y patrones de consumo que perduran a lo largo de la vida.
                  </SectionSubtitle>
                </div>

                {/* Roles familiares */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Roles en la Decisión</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { role: 'Iniciador', desc: 'Identifica la necesidad' },
                      { role: 'Influenciador', desc: 'Afecta la decisión' },
                      { role: 'Decisor', desc: 'Toma la decisión final' },
                      { role: 'Comprador', desc: 'Realiza la compra' },
                      { role: 'Usuario', desc: 'Consume el producto' },
                      { role: 'Evaluador', desc: 'Valora la satisfacción' }
                    ].map((role, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-4">
                        <div className="text-center">
                          <h4 className="font-semibold text-foreground mb-1">{role.role}</h4>
                          <p className="text-xs text-muted-foreground">{role.desc}</p>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 10 - Roles Sociales
  {
    id: 10,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={10} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-3/10 border border-chart-3/20">
                    <div className="w-2 h-2 rounded-full bg-chart-3" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-3 font-semibold">Factor 3</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-3 to-chart-4 bg-clip-text text-transparent">
                      Roles Sociales
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    Cada persona desempeña múltiples roles sociales que influyen en sus 
                    comportamientos de compra y preferencias de productos.
                  </SectionSubtitle>
                </div>

                {/* Tipos de roles */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Tipos de Roles</h3>
                  <div className="space-y-4">
                    {[
                      { role: 'Rol Asignado', desc: 'Basado en características demográficas (edad, género)' },
                      { role: 'Rol Adquirido', desc: 'Conseguido por logros personales (profesión, educación)' },
                      { role: 'Rol Temporal', desc: 'Situacional y cambiante (estudiante, padre)' },
                      { role: 'Rol Múltiple', desc: 'Varios roles simultáneos con diferentes expectativas' }
                    ].map((roleType, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-3 h-3 rounded-full bg-chart-3 mt-2 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-foreground mb-2">{roleType.role}</h4>
                            <p className="text-sm text-muted-foreground">{roleType.desc}</p>
                          </div>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={diverseHousehold}
                    alt="Diversidad de roles sociales"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 11 - Cultura y Subcultura
  {
    id: 11,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={11} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={socialMedia}
                    alt="Diversidad cultural y subculturas"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>

              {/* Right content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-4/10 border border-chart-4/20">
                    <div className="w-2 h-2 rounded-full bg-chart-4" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-4 font-semibold">Factor 4</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-4 to-chart-5 bg-clip-text text-transparent">
                      Cultura y Subcultura
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    Los valores culturales y las subculturas moldean profundamente las 
                    preferencias, comportamientos y patrones de consumo de las personas.
                  </SectionSubtitle>
                </div>

                {/* Elementos culturales */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Elementos Culturales</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { element: 'Valores', desc: 'Creencias fundamentales' },
                      { element: 'Normas', desc: 'Reglas de comportamiento' },
                      { element: 'Símbolos', desc: 'Significados compartidos' },
                      { element: 'Rituales', desc: 'Prácticas culturales' }
                    ].map((element, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-6">
                        <div className="text-center">
                          <h4 className="font-semibold text-foreground mb-2">{element.element}</h4>
                          <p className="text-sm text-muted-foreground">{element.desc}</p>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 12 - Clase Social
  {
    id: 12,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={12} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left content */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-5/10 border border-chart-5/20">
                    <div className="w-2 h-2 rounded-full bg-chart-5" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-5 font-semibold">Factor 5</span>
                  </div>
                  
                  <SectionTitle className="text-3xl md:text-5xl">
                    <span className="bg-gradient-to-r from-chart-5 to-primary bg-clip-text text-transparent">
                      Clase Social
                    </span>
                  </SectionTitle>
                  
                  <SectionSubtitle className="max-w-2xl">
                    La posición socioeconómica influye en los patrones de consumo, 
                    preferencias de marca y canales de compra utilizados.
                  </SectionSubtitle>
                </div>

                {/* Clasificación social */}
                <div className="space-y-6">
                  <h3 className="font-display text-2xl font-bold text-foreground">Clasificación Social</h3>
                  <div className="space-y-3">
                    {[
                      { class: 'Alta', characteristics: 'Lujo, exclusividad, calidad premium' },
                      { class: 'Media-Alta', characteristics: 'Calidad, prestigio, marcas reconocidas' },
                      { class: 'Media', characteristics: 'Valor, confiabilidad, marcas establecidas' },
                      { class: 'Media-Baja', characteristics: 'Precio, funcionalidad, marcas populares' },
                      { class: 'Baja', characteristics: 'Economía, necesidad, marcas genéricas' }
                    ].map((socialClass, i) => (
                      <ElegantCard key={i} variant="minimal" className="p-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-foreground">{socialClass.class}</h4>
                          <p className="text-sm text-muted-foreground text-right">{socialClass.characteristics}</p>
                        </div>
                      </ElegantCard>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right content - Imagen */}
              <div className="lg:col-span-5">
                <ElegantCard variant="highlight" className="overflow-hidden">
                  <img
                    src={b2bPartnership}
                    alt="Representación de diferentes clases sociales"
                    className="w-full h-96 object-cover"
                  />
                </ElegantCard>
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 13 - Estilo de Vida
  {
    id: 13,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={13} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="text-center space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-2/10 border border-chart-2/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-chart-2" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Factor 6</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent">
                    Estilo de Vida
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Los patrones de vida, actividades, intereses y opiniones (AIO) 
                  definen segmentos de consumidores con comportamientos similares.
                </SectionSubtitle>
              </div>

              {/* Dimensiones del estilo de vida */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { 
                    dimension: 'Actividades', 
                    icon: Calendar,
                    examples: ['Trabajo', 'Hobbies', 'Deportes', 'Entretenimiento'],
                    desc: 'Cómo las personas pasan su tiempo'
                  },
                  { 
                    dimension: 'Intereses', 
                    icon: Heart,
                    examples: ['Família', 'Carrera', 'Moda', 'Tecnología'],
                    desc: 'Qué les importa y motiva'
                  },
                  { 
                    dimension: 'Opiniones', 
                    icon: Lightbulb,
                    examples: ['Política', 'Social', 'Cultura', 'Futuro'],
                    desc: 'Qué piensan sobre diversos temas'
                  }
                ].map((dimension, i) => (
                  <ElegantCard key={i} variant="highlight" className="p-8 group hover:scale-105 transition-transform duration-300">
                    <IconWithBackground icon={dimension.icon} className="mx-auto mb-6" />
                    <h3 className="font-display text-2xl font-bold text-foreground mb-4">{dimension.dimension}</h3>
                    <p className="text-muted-foreground mb-6">{dimension.desc}</p>
                    <div className="space-y-2">
                      {dimension.examples.map((example, j) => (
                        <div key={j} className="text-sm text-muted-foreground">• {example}</div>
                      ))}
                    </div>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 14 - Aplicación Práctica
  {
    id: 14,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={14} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="text-center space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Aplicación</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                    Aplicación Práctica
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Cómo utilizar la segmentación de mercados y el análisis de factores sociales 
                  para desarrollar estrategias de marketing efectivas.
                </SectionSubtitle>
              </div>

              {/* Proceso de aplicación */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { 
                    step: '1', 
                    title: 'Identificar Variables', 
                    desc: 'Seleccionar criterios relevantes para el mercado objetivo',
                    icon: Target
                  },
                  { 
                    step: '2', 
                    title: 'Recopilar Datos', 
                    desc: 'Obtener información sobre características del mercado',
                    icon: BarChart3
                  },
                  { 
                    step: '3', 
                    title: 'Segmentar', 
                    desc: 'Dividir el mercado en grupos homogéneos',
                    icon: Layers
                  },
                  { 
                    step: '4', 
                    title: 'Estrategia', 
                    desc: 'Desarrollar enfoques específicos para cada segmento',
                    icon: Lightbulb
                  }
                ].map((step, i) => (
                  <ElegantCard key={i} variant="highlight" className="p-8 text-center group hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                      <span className="text-2xl font-bold text-primary">{step.step}</span>
                    </div>
                    <IconWithBackground icon={step.icon} className="mx-auto mb-4" />
                    <h3 className="font-display text-xl font-bold text-foreground mb-4">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 15 - Casos de Estudio
  {
    id: 15,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={15} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="space-y-12">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-3/10 border border-chart-3/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-chart-3" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-3 font-semibold">Casos de Estudio</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-chart-3 to-chart-4 bg-clip-text text-transparent">
                    Ejemplos Reales
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Casos exitosos de segmentación de mercados y análisis de factores sociales 
                  en diferentes industrias y contextos.
                </SectionSubtitle>
              </div>

              {/* Casos de estudio */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Segmentación B2B - Tecnología',
                    company: 'Empresa de Software',
                    challenge: 'Identificar empresas con mayor potencial de adopción',
                    solution: 'Segmentación por tamaño, sector y madurez tecnológica',
                    result: 'Aumento del 40% en conversión de leads'
                  },
                  {
                    title: 'Factores Sociales - Retail',
                    company: 'Cadena de Moda',
                    challenge: 'Entender preferencias de diferentes grupos demográficos',
                    solution: 'Análisis de roles sociales y estilos de vida',
                    result: 'Mejora del 25% en satisfacción del cliente'
                  }
                ].map((caseStudy, i) => (
                  <ElegantCard key={i} variant="highlight" className="p-8">
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground mb-2">{caseStudy.title}</h3>
                        <p className="text-chart-3 font-semibold">{caseStudy.company}</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Desafío</h4>
                          <p className="text-sm text-muted-foreground">{caseStudy.challenge}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Solución</h4>
                          <p className="text-sm text-muted-foreground">{caseStudy.solution}</p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">Resultado</h4>
                          <p className="text-sm text-muted-foreground">{caseStudy.result}</p>
                        </div>
                      </div>
                    </div>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 16 - Herramientas y Métodos
  {
    id: 16,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={16} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="space-y-12">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-4/10 border border-chart-4/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-chart-4" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-4 font-semibold">Herramientas</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-chart-4 to-chart-5 bg-clip-text text-transparent">
                    Herramientas y Métodos
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Tecnologías y metodologías disponibles para realizar segmentación de mercados 
                  y análisis de factores sociales de manera efectiva.
                </SectionSubtitle>
              </div>

              {/* Herramientas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { 
                    name: 'Análisis Cluster', 
                    desc: 'Agrupación automática de consumidores similares',
                    icon: Network,
                    type: 'Estadístico'
                  },
                  { 
                    name: 'Análisis de Percepción', 
                    desc: 'Mapas de posicionamiento de marcas',
                    icon: Eye,
                    type: 'Visual'
                  },
                  { 
                    name: 'Encuestas Online', 
                    desc: 'Recopilación masiva de datos de consumidores',
                    icon: Smartphone,
                    type: 'Digital'
                  },
                  { 
                    name: 'Focus Groups', 
                    desc: 'Discusiones grupales para insights cualitativos',
                    icon: Users,
                    type: 'Cualitativo'
                  },
                  { 
                    name: 'Big Data', 
                    desc: 'Análisis de grandes volúmenes de datos',
                    icon: BarChart3,
                    type: 'Analítico'
                  },
                  { 
                    name: 'IA y ML', 
                    desc: 'Algoritmos de aprendizaje automático',
                    icon: Brain,
                    type: 'Inteligencia Artificial'
                  }
                ].map((tool, i) => (
                  <ElegantCard key={i} variant="minimal" className="p-6 group hover:scale-105 transition-transform duration-300">
                    <div className="flex items-start gap-4">
                      <IconWithBackground icon={tool.icon} size="md" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-foreground">{tool.name}</h3>
                          <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                            {tool.type}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{tool.desc}</p>
                      </div>
                    </div>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 17 - Tendencias Futuras
  {
    id: 17,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={17} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="space-y-12">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-chart-5/10 border border-chart-5/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-chart-5" />
                  <span className="font-mono text-sm uppercase tracking-wider text-chart-5 font-semibold">Futuro</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-chart-5 to-primary bg-clip-text text-transparent">
                    Tendencias Futuras
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Evolución de la segmentación de mercados y análisis de factores sociales 
                  en la era digital y la transformación tecnológica.
                </SectionSubtitle>
              </div>

              {/* Tendencias */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Personalización Masiva',
                    desc: 'Segmentación individual basada en datos en tiempo real',
                    icon: UserCircle,
                    impact: 'Alto'
                  },
                  {
                    title: 'IA Predictiva',
                    desc: 'Anticipación de comportamientos de compra futuros',
                    icon: Brain,
                    impact: 'Muy Alto'
                  },
                  {
                    title: 'Realidad Virtual',
                    desc: 'Entornos inmersivos para testing de productos',
                    icon: Eye,
                    impact: 'Medio'
                  },
                  {
                    title: 'Sostenibilidad',
                    desc: 'Segmentación basada en valores ambientales',
                    icon: Globe,
                    impact: 'Alto'
                  }
                ].map((trend, i) => (
                  <ElegantCard key={i} variant="highlight" className="p-8 group hover:scale-105 transition-transform duration-300">
                    <div className="space-y-6">
                      <div className="flex items-start justify-between">
                        <IconWithBackground icon={trend.icon} className="flex-shrink-0" />
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          trend.impact === 'Muy Alto' ? 'bg-chart-2/20 text-chart-2' :
                          trend.impact === 'Alto' ? 'bg-chart-3/20 text-chart-3' :
                          'bg-muted/50 text-muted-foreground'
                        }`}>
                          Impacto {trend.impact}
                        </span>
                      </div>
                      
                      <div>
                        <h3 className="font-display text-2xl font-bold text-foreground mb-4">{trend.title}</h3>
                        <p className="text-muted-foreground">{trend.desc}</p>
                      </div>
                    </div>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 18 - Conclusiones Clave
  {
    id: 18,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <SlideNumber number={18} />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="text-center space-y-12">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20 mx-auto">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Conclusiones</span>
                </div>
                
                <SectionTitle className="text-4xl md:text-6xl">
                  <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                    Conclusiones Clave
                  </span>
                </SectionTitle>
                
                <SectionSubtitle className="max-w-4xl mx-auto">
                  Puntos fundamentales para recordar sobre la segmentación de mercados 
                  y los factores sociales del comportamiento del consumidor.
                </SectionSubtitle>
              </div>

              {/* Conclusiones */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Segmentación Efectiva',
                    desc: 'La segmentación correcta mejora significativamente la efectividad del marketing',
                    icon: Target
                  },
                  {
                    title: 'Factores Sociales',
                    desc: 'Los grupos sociales influyen más que las características individuales',
                    icon: Users
                  },
                  {
                    title: 'Adaptación Continua',
                    desc: 'Los mercados evolucionan y requieren actualización constante',
                    icon: TrendingUp
                  },
                  {
                    title: 'Datos de Calidad',
                    desc: 'La información precisa es fundamental para decisiones acertadas',
                    icon: BarChart3
                  },
                  {
                    title: 'Enfoque Integrado',
                    desc: 'Combinar múltiples variables produce mejores resultados',
                    icon: Network
                  },
                  {
                    title: 'Medición de Resultados',
                    desc: 'Evaluar constantemente el impacto de las estrategias',
                    icon: CheckCircle
                  }
                ].map((conclusion, i) => (
                  <ElegantCard key={i} variant="minimal" className="p-6 text-center group hover:scale-105 transition-transform duration-300">
                    <IconWithBackground icon={conclusion.icon} className="mx-auto mb-4" />
                    <h3 className="font-display text-lg font-bold text-foreground mb-3">{conclusion.title}</h3>
                    <p className="text-sm text-muted-foreground">{conclusion.desc}</p>
                  </ElegantCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 19 - Preguntas y Discusión
  {
    id: 19,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={19} />
          
          {/* Fondo sutil */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />
          
          {/* Contenido principal */}
          <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-chart-2/10 border border-chart-2/20">
                <Lightbulb className="w-8 h-8 text-chart-2" />
                <span className="font-mono text-lg uppercase tracking-wider text-chart-2 font-semibold">Discusión</span>
              </div>
              
              <SectionTitle>
                <span className="bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                  Preguntas y Discusión
                </span>
              </SectionTitle>
              
              <SectionSubtitle>
                ¿Tienes alguna pregunta sobre segmentación de mercados o factores sociales? 
                Este es el momento perfecto para aclarar dudas y profundizar en los temas.
              </SectionSubtitle>
            </div>

            {/* Preguntas sugeridas */}
            <ElegantCard variant="highlight" className="p-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Preguntas para Reflexionar</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">Segmentación</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ¿Cómo identificarías las variables más relevantes para tu industria?</li>
                    <li>• ¿Qué herramientas utilizarías para segmentar tu mercado?</li>
                    <li>• ¿Cómo medirías la efectividad de tu segmentación?</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-foreground">Factores Sociales</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• ¿Qué grupos de referencia influyen en tus consumidores?</li>
                    <li>• ¿Cómo cambian los roles familiares en tu mercado?</li>
                    <li>• ¿Qué impacto tiene la cultura en las decisiones de compra?</li>
                  </ul>
                </div>
              </div>
            </ElegantCard>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 20 - Agradecimientos
  {
    id: 20,
    content: (
      <Slide variant="centered">
        <div className="h-full flex items-center justify-center relative overflow-hidden">
          <SlideNumber number={20} />
          
          {/* Fondo sutil */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-chart-2/5" />
          
          {/* Contenido principal */}
          <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto px-8">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-primary/10 border border-primary/20">
                <Star className="w-8 h-8 text-primary" />
                <span className="font-mono text-lg uppercase tracking-wider text-primary font-semibold">Gracias</span>
              </div>
              
              <SectionTitle>
                <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  ¡Gracias por su Atención!
                </span>
              </SectionTitle>
              
              <SectionSubtitle>
                Esperamos que esta presentación haya sido valiosa para comprender 
                la importancia de la segmentación de mercados y los factores sociales 
                en el comportamiento del consumidor.
              </SectionSubtitle>
            </div>

            {/* Información de contacto */}
            <ElegantCard variant="highlight" className="p-8">
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-bold text-foreground">¿Preguntas Adicionales?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                      <GraduationCap className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">Material de Estudio</h4>
                    <p className="text-sm text-muted-foreground">Recursos adicionales disponibles en el campus virtual</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-chart-2/20 flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-8 h-8 text-chart-2" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">Bibliografía</h4>
                    <p className="text-sm text-muted-foreground">Referencias y lecturas recomendadas</p>
                  </div>
                </div>
              </div>
            </ElegantCard>
          </div>
        </div>
      </Slide>
    ),
  },

  // Slide 21 - Slide Interactivo QR
  {
    id: 21,
    content: <InteractiveQRSlide />,
  }
];
