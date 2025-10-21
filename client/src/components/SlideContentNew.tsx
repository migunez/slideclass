import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight, Zap, Brain, Eye, BookOpen, Star, Globe, BarChart3, Calendar, GraduationCap, Info, Megaphone, Smartphone, DollarSign, Thermometer, Sparkles } from 'lucide-react';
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

// Importando las imágenes reales para las nuevas diapositivas
import diapositiva1Img1 from '@assets/generated_images/diapositiva2-img1.png';
import diapositiva2Img1 from '@assets/generated_images/diapositiva2-img1.png';
import diapositiva2Img2 from '@assets/generated_images/diapositiva2-img2.png';
import diapositiva3Img1 from '@assets/generated_images/diapositiva3-img1.png';
import diapositiva4Img1 from '@assets/generated_images/diapositiva4-img1.png';
import diapositiva4Img2 from '@assets/generated_images/diapositiva4-img2.png';
import diapositiva5Img1 from '@assets/generated_images/diapositiva5-img1.png';
import diapositiva5Img2 from '@assets/generated_images/diapositiva5-img2.png';
import diapositiva6Img1 from '@assets/generated_images/diapositiva5-img3.png';

const ultimaImg1 = diapositiva4Img1;
const ultimaImg2 = diapositiva5Img1;  
const ultimaImg3 = diapositiva6Img1;

export const slides = [
  // Slide 1 - Título Principal
  {
    id: 1,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-2/5" />
          
          <div className="relative z-10 text-center space-y-20 px-12 max-w-8xl mx-auto">
            <div className="space-y-12 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm opacity-0 animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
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
];