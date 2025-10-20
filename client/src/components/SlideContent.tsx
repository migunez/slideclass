import { Building2, MapPin, Users, Target, TrendingUp, Layers, Network, UserCircle, Home, ShoppingCart, Heart, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';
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
  {
    id: 1,
    content: (
      <Slide>
        <div className="h-full flex flex-col items-center justify-center space-y-12 text-center">
          <div className="space-y-6 opacity-0 animate-[fadeInUp_0.8s_ease-out_0.2s_forwards]">
            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-foreground">
              Segmentación de Mercados
            </h1>
            <p className="font-mono text-xl md:text-2xl text-muted-foreground uppercase tracking-wider opacity-0 animate-[fadeIn_0.8s_ease-out_0.6s_forwards]">
              Variables Estratégicas y Comportamiento del Consumidor
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl mt-12">
            <Card className="p-8 transition-all duration-500 opacity-0 animate-[slideInLeft_0.8s_ease-out_1s_forwards]" style={{ transform: 'translateX(-50px)' }}>
              <img 
                src={businessMeeting} 
                alt="Reunión empresarial profesional" 
                className="w-full h-48 object-cover rounded-lg mb-6 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.3s_forwards]"
              />
              <h3 className="font-serif text-2xl font-bold mb-3 text-foreground opacity-0 animate-[fadeIn_0.5s_ease-out_1.6s_forwards]">Mercados Industriales</h3>
              <p className="text-muted-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.8s_forwards]">
                Análisis de variables clave para la segmentación efectiva en entornos B2B
              </p>
            </Card>
            
            <Card className="p-8 transition-all duration-500 opacity-0 animate-[slideInRight_0.8s_ease-out_1.2s_forwards]" style={{ transform: 'translateX(50px)' }}>
              <img 
                src={b2bPartnership} 
                alt="Asociación B2B" 
                className="w-full h-48 object-cover rounded-lg mb-6 shadow-lg opacity-0 animate-[scaleIn_0.6s_ease-out_1.5s_forwards]"
              />
              <h3 className="font-serif text-2xl font-bold mb-3 text-foreground opacity-0 animate-[fadeIn_0.5s_ease-out_1.7s_forwards]">Factores Sociales</h3>
              <p className="text-muted-foreground leading-relaxed opacity-0 animate-[fadeIn_0.5s_ease-out_1.9s_forwards]">
                Comprensión profunda de los grupos de referencia y la influencia familiar
              </p>
            </Card>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 2,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="opacity-0 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards]">
                <p className="font-mono text-sm uppercase tracking-widest text-chart-2 mb-4">Tema 3.5</p>
                <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">
                  Variables de Segmentación Industrial
                </h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  La segmentación de mercados industriales permite dividir a las empresas compradoras 
                  en grupos con características y necesidades similares, optimizando estrategias comerciales 
                  y maximizando resultados.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: MapPin, label: 'Ubicación', color: 'text-chart-2', delay: '0.5s' },
                  { icon: Building2, label: 'Tipo', color: 'text-chart-3', delay: '0.6s' },
                  { icon: TrendingUp, label: 'Tamaño', color: 'text-primary', delay: '0.7s' },
                  { icon: Target, label: 'Uso', color: 'text-chart-4', delay: '0.8s' },
                ].map((item, i) => (
                  <Card 
                    key={i} 
                    className="p-6 transition-all duration-500 opacity-0"
                    style={{ animation: `slideInUp 0.6s ease-out ${item.delay} forwards` }}
                  >
                    <item.icon className={`w-10 h-10 ${item.color} mb-3`} />
                    <p className="font-semibold text-foreground">{item.label}</p>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <img 
                src={businessMeeting} 
                alt="Entorno empresarial moderno" 
                className="w-full rounded-2xl shadow-2xl object-cover h-64 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards]"
              />
              <img 
                src={b2bPartnership} 
                alt="Asociación B2B estratégica" 
                className="w-full rounded-2xl shadow-2xl object-cover h-64 opacity-0 animate-[slideInRight_0.8s_ease-out_0.7s_forwards]"
              />
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_1.2s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte Nicole_1760933350093.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
  {
    id: 3,
    content: (
      <Slide>
        <div className="h-full flex flex-col justify-center space-y-12">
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
                src={globalMap} 
                alt="Mapa de red empresarial global" 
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
                src={businessSectors} 
                alt="Diversidad de sectores empresariales" 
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
              
              <img 
                src={smallVsLarge} 
                alt="Comparación pequeñas vs grandes empresas" 
                className="w-full h-52 object-cover rounded-xl shadow-lg mb-6 opacity-0 animate-[scaleIn_0.7s_ease-out_1s_forwards]"
              />
              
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
              
              <img 
                src={productUsage} 
                alt="Uso de producto en contexto empresarial" 
                className="w-full h-52 object-cover rounded-xl shadow-lg mb-6 opacity-0 animate-[scaleIn_0.7s_ease-out_1.2s_forwards]"
              />
              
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
              
              <img 
                src={friendsGroup} 
                alt="Grupo de amigos interactuando" 
                className="w-full rounded-xl shadow-lg object-cover h-56 opacity-0 animate-[zoomIn_0.7s_ease-out_1.2s_forwards]"
              />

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
                alt="Grupo de amigos interactuando" 
                className="w-full rounded-2xl shadow-2xl object-cover h-72 opacity-0 animate-[slideInRight_0.8s_ease-out_0.4s_forwards]"
              />
              <img 
                src={socialMedia} 
                alt="Comunidad en redes sociales" 
                className="w-full rounded-2xl shadow-2xl object-cover h-72 opacity-0 animate-[slideInRight_0.8s_ease-out_0.7s_forwards]"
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
                src={modernFamily} 
                alt="Familia moderna en el hogar" 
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
        <div className="h-full flex flex-col justify-center space-y-12">
          <div className="text-center opacity-0 animate-[fadeInDown_0.7s_ease-out_0.1s_forwards]">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
              Unidad Familiar y Patrones de Consumo
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto opacity-0 animate-[fadeIn_0.6s_ease-out_0.4s_forwards]">
              El tipo de unidad familiar influye profundamente en los productos que se compran y las decisiones que se toman
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8 space-y-6 opacity-0 animate-[slideInLeft_0.8s_ease-out_0.6s_forwards]">
              <div className="opacity-0 animate-[fadeIn_0.5s_ease-out_0.9s_forwards]">
                <h3 className="font-serif text-3xl font-bold text-foreground mb-4">Tipos de Unidad Familiar</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Conjunto de personas que conviven en un mismo hogar y comparten responsabilidades, 
                  gastos y decisiones de consumo.
                </p>
              </div>

              <img 
                src={diverseHousehold} 
                alt="Tipos diversos de hogares" 
                className="w-full rounded-xl object-cover h-56 shadow-lg opacity-0 animate-[zoomIn_0.7s_ease-out_1.2s_forwards]"
              />

              <div className="space-y-3">
                {[
                  { 
                    icon: Home, 
                    type: 'Familias Tradicionales', 
                    desc: 'Padre, madre e hijos',
                    pattern: 'Mayor gasto en educación, alimentos y productos para el hogar',
                    delay: '1.5s'
                  },
                  { 
                    icon: UserCircle, 
                    type: 'Familias Monoparentales', 
                    desc: 'Un solo padre o madre con hijos',
                    pattern: 'Enfoque en practicidad, ahorro de tiempo y multifuncionalidad',
                    delay: '1.7s'
                  },
                  { 
                    icon: Users, 
                    type: 'Parejas sin Hijos', 
                    desc: 'Jóvenes o adultos sin descendencia',
                    pattern: 'Mayor inversión en viajes, entretenimiento, tecnología y experiencias',
                    delay: '1.9s'
                  },
                  { 
                    icon: UserCircle, 
                    type: 'Personas que Viven Solas', 
                    desc: 'Hogares unipersonales',
                    pattern: 'Productos individuales, servicios de conveniencia y entretenimiento personal',
                    delay: '2.1s'
                  },
                ].map((item, i) => (
                  <div key={i} className="p-5 rounded-xl bg-gradient-to-r from-accent/50 to-transparent border-l-4 border-chart-2 opacity-0"
                    style={{ animation: `slideInLeft 0.6s ease-out ${item.delay} forwards` }}
                  >
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-12 h-12 rounded-full bg-chart-2/20 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground mb-1">{item.type}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                    <p className="text-xs text-foreground/80 pl-16 italic">{item.pattern}</p>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-6">
              <img 
                src={modernFamily} 
                alt="Familia moderna en el hogar" 
                className="w-full rounded-2xl shadow-2xl object-cover h-96 opacity-0 animate-[slideInRight_0.8s_ease-out_0.8s_forwards]"
              />

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-chart-4/10 border-primary opacity-0 animate-[scaleIn_0.7s_ease-out_2.3s_forwards]">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Target className="w-8 h-8 text-primary flex-shrink-0" />
                    <div>
                      <p className="font-bold text-foreground mb-2">Ejemplo Comparativo</p>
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

              <Card className="p-6 opacity-0 animate-[fadeInUp_0.6s_ease-out_2.5s_forwards]">
                <p className="text-xs font-mono uppercase tracking-wider text-chart-3 mb-3">Insight Clave</p>
                <p className="text-sm text-foreground leading-relaxed">
                  No todas las familias son iguales. Comprender la estructura y composición del hogar 
                  es fundamental para adaptar estrategias de marketing y desarrollar productos que 
                  respondan a necesidades específicas de cada tipo de unidad familiar.
                </p>
              </Card>
            </div>
          </div>
          
          <div className="pt-6 border-t border-border opacity-0 animate-[fadeIn_0.5s_ease-out_2.8s_forwards]">
            <p className="text-sm text-muted-foreground font-mono">
              Fuente: Parte diego_1760933360139.pdf
            </p>
          </div>
        </div>
      </Slide>
    ),
  },
];
