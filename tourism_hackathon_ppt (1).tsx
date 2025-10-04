import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Target, Rocket, Users, TrendingUp, Calendar, Award, Brain, Zap, BarChart3, MessageSquare, Video, Camera, Globe, DollarSign, CheckCircle, Star, Clock, MapPin } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1 - Portada
    {
      type: 'cover',
      title: 'TURISMO CÓRDOBA NORTE',
      subtitle: 'Programa Integral de Transformación Digital',
      tagline: 'De la Visibilidad a la Rentabilidad en 4 Semanas',
      background: 'from-orange-500 to-red-600'
    },
    
    // Slide 2 - El Problema
    {
      type: 'problem',
      title: 'EL DESAFÍO REAL',
      subtitle: 'Más allá del contenido bonito',
      problems: [
        { icon: TrendingUp, text: 'El 78% del contenido turístico no genera conversiones reales', color: 'text-red-500' },
        { icon: DollarSign, text: 'Crear contenido sin estrategia = Inversión sin retorno', color: 'text-orange-500' },
        { icon: Target, text: 'La IA es una herramienta, no la solución completa', color: 'text-yellow-600' }
      ]
    },

    // Slide 3 - Nuestra Diferencia
    {
      type: 'difference',
      title: 'NUESTRA PROPUESTA',
      subtitle: 'Metodología ROI-First',
      pillars: [
        { 
          icon: Brain, 
          title: 'Estrategia Antes que Táctica',
          desc: 'Definimos objetivos medibles antes de crear contenido'
        },
        { 
          icon: BarChart3, 
          title: 'Datos que Guían Decisiones',
          desc: 'Cada acción respaldada por métricas y análisis de mercado'
        },
        { 
          icon: Rocket, 
          title: 'Implementación Inmediata',
          desc: 'Resultados visibles desde la primera semana'
        }
      ]
    },

    // Slide 4 - Estructura del Programa
    {
      type: 'structure',
      title: 'ARQUITECTURA DEL PROGRAMA',
      subtitle: '4 Fases Integradas',
      phases: [
        { week: 'Semana 1', title: 'DIAGNÓSTICO ESTRATÉGICO', color: 'bg-blue-500' },
        { week: 'Semana 2', title: 'PRODUCCIÓN INTELIGENTE', color: 'bg-purple-500' },
        { week: 'Semana 3', title: 'CONVERSIÓN Y VENTAS', color: 'bg-green-500' },
        { week: 'Semana 4', title: 'HACKATHON INTENSIVO', color: 'bg-orange-500' }
      ]
    },

    // Slide 5 - Fase 1
    {
      type: 'phase',
      phase: '01',
      title: 'DIAGNÓSTICO ESTRATÉGICO',
      subtitle: 'Semana 1 - Online',
      duration: '3 horas',
      content: [
        { icon: Target, title: 'Auditoría Digital Personalizada', desc: 'Análisis profundo de presencia actual y competencia directa' },
        { icon: Users, title: 'Definición de Avatar de Cliente', desc: 'Quién es tu cliente ideal y qué busca realmente' },
        { icon: MapPin, title: 'Posicionamiento Único', desc: 'Qué te diferencia en el mercado turístico del norte' },
        { icon: BarChart3, title: 'KPIs y Objetivos Medibles', desc: 'Establecer métricas claras de éxito (reservas, leads, engagement)' }
      ],
      deliverable: 'Plan Estratégico Digital Personalizado'
    },

    // Slide 6 - Fase 2
    {
      type: 'phase',
      phase: '02',
      title: 'PRODUCCIÓN INTELIGENTE CON IA',
      subtitle: 'Semana 2 - Online',
      duration: '4 horas',
      content: [
        { icon: Camera, title: 'Sistema de Contenido Estratégico', desc: 'Pilar de contenido, calendario y tipos de publicaciones según objetivos' },
        { icon: Brain, title: 'IA para Turismo Específico', desc: 'GPTs personalizados + Prompts efectivos para tu nicho exacto' },
        { icon: Video, title: 'Producción Eficiente', desc: 'Workflow completo: desde idea hasta publicación en 30 minutos' },
        { icon: Zap, title: 'Banco de Contenido Modular', desc: 'Crea una vez, reutiliza 10 veces con variaciones inteligentes' }
      ],
      deliverable: 'Kit de Producción + 30 días de contenido planificado'
    },

    // Slide 7 - Fase 3
    {
      type: 'phase',
      phase: '03',
      title: 'CONVERSIÓN Y AUTOMATIZACIÓN',
      subtitle: 'Semana 3 - Online',
      duration: '4 horas',
      content: [
        { icon: MessageSquare, title: 'Embudo de Conversión Completo', desc: 'Desde Instagram/TikTok hasta reserva confirmada' },
        { icon: Zap, title: 'Automatizaciones Inteligentes', desc: 'Chatbots, respuestas automáticas y seguimiento de leads 24/7' },
        { icon: DollarSign, title: 'Técnicas de Cierre Específicas', desc: 'Copywriting y gatillos mentales para sector turístico' },
        { icon: BarChart3, title: 'Dashboard de Seguimiento', desc: 'Panel simple para medir conversiones en tiempo real' }
      ],
      deliverable: 'Sistema de Ventas Automatizado Funcional'
    },

    // Slide 8 - Fase 4 Intro
    {
      type: 'hackathon-intro',
      title: 'HACKATHON PRESENCIAL',
      subtitle: 'Semana 4 - Córdoba Norte',
      tagline: 'De la Teoría a la Implementación Real',
      stats: [
        { number: '10', label: 'Horas Intensivas', icon: Clock },
        { number: '2', label: 'Mentores Expertos', icon: Users },
        { number: '100%', label: 'Aplicación Práctica', icon: Rocket }
      ]
    },

    // Slide 9 - Agenda Hackathon
    {
      type: 'agenda',
      title: 'AGENDA HACKATHON',
      subtitle: 'Sábado Intensivo',
      schedule: [
        { time: '09:00', title: 'Bienvenida & Diagnóstico Rápido', duration: '45 min' },
        { time: '09:45', title: 'Sprint 1: Optimización de Perfil y Branding Visual', duration: '2h' },
        { time: '12:00', title: 'Almuerzo Networking', duration: '1h' },
        { time: '13:00', title: 'Sprint 2: Producción de Contenido con IA', duration: '2.5h' },
        { time: '15:30', title: 'Coffee Break', duration: '30 min' },
        { time: '16:00', title: 'Sprint 3: Configuración de Automatizaciones', duration: '2h' },
        { time: '18:00', title: 'Pitch de Proyectos & Premiación', duration: '1h' }
      ]
    },

    // Slide 10 - Metodología Práctica
    {
      type: 'methodology',
      title: 'METODOLOGÍA DEL HACKATHON',
      subtitle: 'Aprender Haciendo',
      methods: [
        {
          title: 'Work Stations Rotativas',
          desc: 'Cada equipo rota por 3 estaciones con mentores especializados',
          icon: Users
        },
        {
          title: 'Proyectos Reales',
          desc: 'Trabajamos sobre TU negocio, no casos ficticios',
          icon: Target
        },
        {
          title: 'Implementación en Vivo',
          desc: 'Configuramos y publicamos contenido durante el evento',
          icon: Zap
        },
        {
          title: 'Feedback Inmediato',
          desc: 'Correcciones y mejoras en tiempo real por expertos',
          icon: MessageSquare
        }
      ]
    },

    // Slide 11 - Entregables
    {
      type: 'deliverables',
      title: 'ENTREGABLES CONCRETOS',
      subtitle: 'Lo que te llevas del programa',
      items: [
        { icon: CheckCircle, text: 'Plan Estratégico Digital de 90 días' },
        { icon: CheckCircle, text: 'Perfil optimizado en Instagram y TikTok' },
        { icon: CheckCircle, text: 'Banco de 30+ piezas de contenido' },
        { icon: CheckCircle, text: 'Sistema de automatización configurado y activo' },
        { icon: CheckCircle, text: 'GPTs personalizados para tu tipo de negocio' },
        { icon: CheckCircle, text: 'Dashboard de métricas personalizado' },
        { icon: CheckCircle, text: 'Comunidad privada de seguimiento post-evento' },
        { icon: CheckCircle, text: 'Certificado de participación digital' }
      ]
    },

    // Slide 12 - Herramientas
    {
      type: 'tools',
      title: 'STACK TECNOLÓGICO',
      subtitle: 'Herramientas que dominarás en el programa',
      tools: [
        { icon: Video, name: 'CapCut', category: 'Edición de Video' },
        { icon: BarChart3, name: 'Metricool', category: 'Gestión de RRSS' },
        { icon: Brain, name: 'ChatGPT', category: 'IA Generativa' },
        { icon: Globe, name: 'Perplexity', category: 'Búsqueda IA' },
        { icon: Brain, name: 'Google AI Studio', category: 'IA Avanzada' },
        { icon: Video, name: 'Kling AI', category: 'Video con IA' },
        { icon: Camera, name: 'HeyGen', category: 'Avatares IA' },
        { icon: Globe, name: 'Tilda', category: 'Landing Pages' },
        { icon: MessageSquare, name: 'Chatplace', category: 'Chatbots' },
        { icon: Zap, name: 'Agente IA WhatsApp', category: 'Automatización' },
        { icon: MessageSquare, name: 'Chatbot WhatsApp', category: 'Atención 24/7' },
        { icon: Users, name: 'Kommo', category: 'CRM' },
        { icon: DollarSign, name: 'Meta Ads', category: 'Publicidad' }
      ],
      note: 'Las herramientas pueden variar según las necesidades y capacidad tecnológica de los participantes durante el hackathon'
    },

    // Slide 13 - Premios
    {
      type: 'awards',
      title: 'PREMIOS Y RECONOCIMIENTOS',
      awards: [
        {
          tier: 'Gran Premio',
          prize: 'Mentoría 1 a 1 por 3 meses',
          icon: Star,
          color: 'from-yellow-400 to-orange-500'
        },
        {
          tier: 'Segundo Lugar',
          prize: 'CapCut Pro por 1 año',
          icon: Award,
          color: 'from-gray-300 to-gray-400'
        },
        {
          tier: 'Tercer Lugar',
          prize: 'Sesión de Estrategia + Análisis de Competencia',
          icon: Award,
          color: 'from-amber-600 to-amber-700'
        }
      ],
      special: [
        'Mejor Implementación de IA',
        'Contenido Más Creativo',
        'Mayor Potencial de ROI',
        'Mejor Trabajo en Equipo'
      ]
    },

    // Slide 14 - Perfil Participante
    {
      type: 'profile',
      title: '¿PARA QUIÉN ES ESTE PROGRAMA?',
      ideal: [
        'Hoteles y alojamientos del norte cordobés',
        'Restaurantes y experiencias gastronómicas',
        'Agencias de turismo y operadores',
        'Emprendimientos turísticos emergentes',
        'Atracciones y actividades locales'
      ],
      requirements: [
        'Negocio turístico operativo (o en fase de lanzamiento)',
        'Compromiso de asistir a las 4 semanas completas',
        'Laptop y conexión estable para sesiones online',
        'Disposición para implementar durante el programa'
      ]
    },

    // Slide 15 - Inversión
    {
      type: 'investment',
      title: 'PRESUPUESTO',
      price: '$5.380.000',
      subtitle: 'Se requiere 1 mes para preparar el contenido y armar el equipo de trabajo',
      includes: [
        '3 sesiones online en vivo (11 horas totales)',
        'Hackathon presencial de día completo',
        'Materiales y recursos descargables',
        'Acceso a GPTs personalizados',
        'Comunidad privada por 6 meses',
        'Certificado digital de participación',
        'Viáticos incluidos',
        'Premios'
      ]
    },

    // Slide 16 - Garantía
    {
      type: 'guarantee',
      title: 'NUESTRA GARANTÍA',
      promise: 'Si al finalizar el hackathon las empresas no tienen un sistema digital funcional, se ofrecerán 3 sesiones extra de consultoría a los participantes para implementar lo que haya quedado pendiente.',
      why: 'Porque confiamos en nuestra metodología y en que si te comprometes, obtendrás resultados.'
    },

    // Slide 17 - Call to Action
    {
      type: 'cta',
      title: '¿LISTOS PARA TRANSFORMAR EL TURISMO DEL NORTE CORDOBÉS?',
      action: 'Contacto',
      expert: {
        name: 'Felipe Gandolfo',
        instagram: '@soyfelipegandolfo',
        whatsapp: '+54 351 2838363',
        email: 'felipegandolfo@gmail.com',
        web: 'www.glassmedia.com.ar'
      }
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const renderSlide = (slide) => {
    switch (slide.type) {
      case 'cover':
        return (
          <div className={`h-full bg-gradient-to-br ${slide.background} text-white flex flex-col justify-center items-center p-12`}>
            <div className="text-6xl font-bold mb-4 text-center leading-tight">{slide.title}</div>
            <div className="text-3xl mb-8 text-center opacity-90">{slide.subtitle}</div>
            <div className="text-xl border-t-2 border-white pt-6 mt-6 opacity-80">{slide.tagline}</div>
          </div>
        );

      case 'problem':
        return (
          <div className="h-full bg-gray-900 text-white p-12">
            <h1 className="text-5xl font-bold mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-400 mb-12">{slide.subtitle}</p>
            <div className="space-y-8">
              {slide.problems.map((problem, idx) => (
                <div key={idx} className="flex items-start gap-6 bg-gray-800 p-6 rounded-lg">
                  <problem.icon className={`${problem.color} w-12 h-12 flex-shrink-0`} />
                  <p className="text-2xl">{problem.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'difference':
        return (
          <div className="h-full bg-gradient-to-br from-blue-50 to-purple-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-600 mb-12">{slide.subtitle}</p>
            <div className="grid grid-cols-3 gap-8">
              {slide.pillars.map((pillar, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl shadow-lg">
                  <pillar.icon className="w-16 h-16 text-blue-600 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                  <p className="text-gray-600 text-lg">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'structure':
        return (
          <div className="h-full bg-gray-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-600 mb-12">{slide.subtitle}</p>
            <div className="grid grid-cols-2 gap-6">
              {slide.phases.map((phase, idx) => (
                <div key={idx} className={`${phase.color} text-white p-8 rounded-xl`}>
                  <div className="text-xl opacity-80 mb-2">{phase.week}</div>
                  <div className="text-3xl font-bold">{phase.title}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'phase':
        return (
          <div className="h-full bg-gradient-to-br from-indigo-50 to-blue-50 p-12">
            <div className="flex items-baseline gap-4 mb-6">
              <span className="text-6xl font-bold text-indigo-600">{slide.phase}</span>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">{slide.title}</h1>
                <p className="text-xl text-gray-600">{slide.subtitle} • {slide.duration}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {slide.content.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg shadow">
                  <div className="flex items-start gap-3">
                    <item.icon className="w-8 h-8 text-indigo-600 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-indigo-600 text-white p-4 rounded-lg">
              <span className="font-bold">Entregable:</span> {slide.deliverable}
            </div>
          </div>
        );

      case 'hackathon-intro':
        return (
          <div className="h-full bg-gradient-to-br from-orange-500 to-red-600 text-white p-12">
            <h1 className="text-6xl font-bold mb-3">{slide.title}</h1>
            <p className="text-3xl mb-6 opacity-90">{slide.subtitle}</p>
            <p className="text-2xl italic mb-12 border-l-4 pl-6 border-white">{slide.tagline}</p>
            <div className="grid grid-cols-3 gap-8">
              {slide.stats.map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur p-8 rounded-xl text-center">
                  <stat.icon className="w-16 h-16 mx-auto mb-4" />
                  <div className="text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-xl">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'agenda':
        return (
          <div className="h-full bg-gray-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-600 mb-8">{slide.subtitle}</p>
            <div className="space-y-3">
              {slide.schedule.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg shadow flex items-center gap-6">
                  <div className="text-2xl font-bold text-orange-600 w-24">{item.time}</div>
                  <div className="flex-1">
                    <div className="text-xl font-bold">{item.title}</div>
                  </div>
                  <div className="text-gray-500">{item.duration}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'methodology':
        return (
          <div className="h-full bg-gradient-to-br from-purple-50 to-pink-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-600 mb-12">{slide.subtitle}</p>
            <div className="grid grid-cols-2 gap-6">
              {slide.methods.map((method, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-lg">
                  <method.icon className="w-12 h-12 text-purple-600 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{method.title}</h3>
                  <p className="text-gray-600 text-lg">{method.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'deliverables':
        return (
          <div className="h-full bg-green-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-600 mb-10">{slide.subtitle}</p>
            <div className="grid grid-cols-2 gap-4">
              {slide.items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 bg-white p-4 rounded-lg shadow">
                  <item.icon className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-lg">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'awards':
        return (
          <div className="h-full bg-gray-900 text-white p-12">
            <h1 className="text-5xl font-bold mb-12">{slide.title}</h1>
            <div className="grid grid-cols-3 gap-6 mb-8">
              {slide.awards.map((award, idx) => (
                <div key={idx} className={`bg-gradient-to-br ${award.color} p-6 rounded-xl text-center`}>
                  <award.icon className="w-16 h-16 mx-auto mb-4" />
                  <div className="text-2xl font-bold mb-3">{award.tier}</div>
                  <div className="text-lg">{award.prize}</div>
                </div>
              ))}
            </div>
            <div className="bg-gray-800 p-6 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Premios Especiales:</h3>
              <div className="grid grid-cols-2 gap-3">
                {slide.special.map((sp, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-400" />
                    <span className="text-lg">{sp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="h-full bg-blue-50 p-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-12">{slide.title}</h1>
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-blue-600">Perfil Ideal:</h3>
                <ul className="space-y-3">
                  {slide.ideal.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-blue-600">Requisitos:</h3>
                <ul className="space-y-3">
                  {slide.requirements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'investment':
        return (
          <div className="h-full bg-gradient-to-br from-green-600 to-emerald-700 text-white p-12">
            <h1 className="text-5xl font-bold mb-8">{slide.title}</h1>
            <div className="bg-white/10 backdrop-blur p-8 rounded-xl max-w-3xl mx-auto">
              <div className="text-2xl mb-2">Inversión Total</div>
              <div className="text-6xl font-bold mb-4">{slide.price}</div>
              <div className="text-lg opacity-90 mb-8 border-t border-white/30 pt-6">{slide.subtitle}</div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold mb-4">Incluye:</h3>
                {slide.includes.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'guarantee':
        return (
          <div className="h-full bg-gradient-to-br from-blue-600 to-purple-700 text-white p-12 flex flex-col justify-center">
            <h1 className="text-6xl font-bold mb-12 text-center">{slide.title}</h1>
            <div className="bg-white/10 backdrop-blur p-12 rounded-2xl text-center max-w-4xl mx-auto">
              <Award className="w-24 h-24 mx-auto mb-8" />
              <p className="text-3xl mb-8 leading-relaxed">{slide.promise}</p>
              <p className="text-xl italic opacity-90">{slide.why}</p>
            </div>
          </div>
        );

      case 'tools':
        return (
          <div className="h-full bg-gradient-to-br from-gray-900 to-gray-800 text-white p-12">
            <h1 className="text-5xl font-bold mb-3">{slide.title}</h1>
            <p className="text-2xl text-gray-300 mb-8">{slide.subtitle}</p>
            <div className="grid grid-cols-4 gap-4 mb-6">
              {slide.tools.map((tool, idx) => (
                <div key={idx} className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-lg">
                  <tool.icon className="w-8 h-8 mb-2" />
                  <div className="font-bold text-lg mb-1">{tool.name}</div>
                  <div className="text-sm opacity-80">{tool.category}</div>
                </div>
              ))}
            </div>
            <div className="bg-yellow-500/20 border-2 border-yellow-500 p-4 rounded-lg">
              <p className="text-sm text-yellow-200"><strong>Nota:</strong> {slide.note}</p>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div className="h-full bg-gradient-to-br from-orange-500 to-pink-600 text-white p-12 flex flex-col justify-center items-center">
            <h1 className="text-5xl font-bold mb-12 text-center">{slide.title}</h1>
            <div className="bg-white/10 backdrop-blur p-12 rounded-2xl max-w-2xl">
              <div className="text-3xl font-bold mb-6 text-center">{slide.action}</div>
              <div className="h-1 bg-white w-32 mx-auto mb-8"></div>
              <div className="space-y-5 text-xl">
                <div className="text-center">
                  <div className="font-bold text-2xl mb-2">Experto:</div>
                  <div className="text-3xl">{slide.expert.name}</div>
                </div>
                <div className="border-t border-white/30 pt-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="font-bold">Instagram:</div>
                    <div className="text-right">{slide.expert.instagram}</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold">WhatsApp:</div>
                    <div className="text-right">{slide.expert.whatsapp}</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold">Email:</div>
                    <div className="text-right">{slide.expert.email}</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold">Web:</div>
                    <div className="text-right">{slide.expert.web}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div className="h-full bg-gray-200 flex items-center justify-center">Slide no definido</div>;
    }
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      <div className="flex-1 bg-white shadow-lg overflow-hidden">
        {renderSlide(slides[currentSlide])}
      </div>
      
      <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition"
        >
          <ChevronLeft className="w-5 h-5" />
          Anterior
        </button>
        
        <div className="flex items-center gap-4">
          <span className="text-sm">
            Diapositiva {currentSlide + 1} de {slides.length}
          </span>
          <div className="flex gap-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition ${
                  idx === currentSlide ? 'bg-orange-500 w-8' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
        
        <button
          onClick={nextSlide}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg transition"
        >
          Siguiente
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Presentation;