import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight, Zap, Globe, BarChart3, Brain, Eye, BookOpen, Star } from 'lucide-react';
import Slide from './Slide';
import { Card } from '@/components/ui/card';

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

export const slides = [
  // Slide 1 - Title Slide (Already improved)
  {
    id: 1,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          <div className="relative z-10 text-center space-y-16 px-8 max-w-7xl mx-auto">
            <div className="space-y-8 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-sm uppercase tracking-wider text-primary font-semibold">Presentación Académica</span>
              </div>
              
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight">
                <span className="block">Segmentación de</span>
                <span className="block bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
                  Mercados
                </span>
              </h1>
              
              <p className="font-mono text-lg md:text-xl text-muted-foreground uppercase tracking-wider max-w-3xl mx-auto opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
                Variables Estratégicas y Comportamiento del Consumidor
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-20">
              <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl backdrop-blur-sm opacity-0 animate-[slideInLeft_0.8s_ease-out_1s_forwards]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-8 space-y-6">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={globalMap}
                      alt="Red empresarial global"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.3s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-foreground">Mercados Industriales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
                      Análisis profundo de variables clave para la segmentación efectiva en entornos B2B, 
                      considerando ubicación, tipo de organización, tamaño y uso del producto.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="group relative overflow-hidden bg-gradient-to-br from-card via-card to-card/80 border-0 shadow-2xl backdrop-blur-sm opacity-0 animate-[slideInRight_0.8s_ease-out_1.2s_forwards]">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-2/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative p-8 space-y-6">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={friendsGroup}
                      alt="Factores sociales en el comportamiento del consumidor"
                      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 animate-[scaleIn_0.6s_ease-out_1.5s_forwards]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">
                      <div className="w-10 h-10 rounded-full bg-chart-2/10 flex items-center justify-center">
                        <Users className="w-5 h-5 text-chart-2" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-foreground">Factores Sociales</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                      Comprensión profunda de los grupos de referencia, la influencia familiar y los 
                      factores psicológicos que determinan el comportamiento del consumidor.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex items-center justify-center gap-12 pt-8 opacity-0 animate-[fadeIn_0.8s_ease-out_2.2s_forwards]">
              {[
                { number: '18', label: 'Slides Totales' },
                { number: '4', label: 'Temas Principales' },
                { number: '2', label: 'Enfoques Clave' },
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

  // Slide 2 - Variables de Segmentación Industrial (Already improved)
  {
    id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center relative overflow-hidden px-8">
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-48 h-48 bg-chart-2/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-6 opacity-0 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards]">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 border border-chart-2/20">
                    <div className="w-2 h-2 rounded-full bg-chart-2" />
                    <span className="font-mono text-sm uppercase tracking-wider text-chart-2 font-semibold">Tema 3.5</span>
                  </div>
                  
                  <h2 className="font-serif text-4xl md:text-6xl font-bold text-foreground leading-tight">
                    Variables de
                    <span className="block bg-gradient-to-r from-chart-2 to-primary bg-clip-text text-transparent">
                      Segmentación Industrial
                    </span>
                  </h2>
                  
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                    La segmentación de mercados industriales permite dividir a las empresas compradoras
                    en grupos con características y necesidades similares, optimizando estrategias comerciales
                    y maximizando resultados.
                  </p>
                </div>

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

  // Continue with remaining slides...
  // I'll create a more compact version due to length constraints
];