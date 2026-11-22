import { Service } from "../types/types";

export const services: { Frontend: Service[]; Backend: Service[] } = {
  Frontend: [
  {
    id: "web-design",
    title: "Diseño Web y Maquetación",
    description: "Interfaces atractivas y funcionales adaptadas a tu marca y objetivos.",
    cta: "Empezar mi diseño",
    tag: "web-design",
    points: [
      "Diseño personalizado alineado con la identidad de tu marca y tu público objetivo.",
      "Implementación pixel-perfect desde Figma u otra herramienta de diseño.",
      "Tipografía, sistema de colores y jerarquía visual consistentes.",
      "Diseños optimizados para lectura y conversión.",
      "Compatibilidad entre navegadores (Chrome, Firefox, Safari y Edge).",
    ],
    heroQuestion: "¿Tu web está causando la primera impresión correcta?",
    whyItMatters:
      "Tienes menos de 3 segundos para convencer a un visitante de quedarse. Una web mal diseñada no solo se ve mal: aleja clientes potenciales. Un buen diseño genera confianza, transmite profesionalidad y guía al usuario hacia la acción.",
    factors: [
      {
        title: "Consistencia de marca",
        description:
          "Cada color, tipografía y espaciado está alineado con tu identidad visual para que la web sea una extensión natural de tu negocio.",
      },
      {
        title: "Jerarquía visual",
        description:
          "El contenido se estructura para que la mirada del usuario fluya de forma natural desde lo más importante hasta la llamada a la acción.",
      },
      {
        title: "Diseño enfocado en conversión",
        description:
          "Cada sección tiene un propósito claro: guiar al visitante a contactar contigo, no solo a navegar.",
      },
      {
        title: "Compatibilidad entre navegadores",
        description:
          "Tu diseño funciona igual en Chrome, Firefox, Safari y Edge, en cualquier dispositivo.",
      },
      {
        title: "Diseño optimizado para rendimiento",
        description:
          "Los recursos se optimizan para que la web cargue rápido sin sacrificar calidad visual.",
      },
    ],
    benefits: [
      "Los visitantes confían en tu negocio desde el primer segundo.",
      "Menor tasa de rebote.",
      "Más contactos y conversiones con el mismo tráfico.",
      "Una imagen profesional que justifica tus precios.",
      "Un sistema de diseño escalable para el crecimiento del negocio.",
    ],
    faqs: [
      {
        question: "¿Tengo que aportar un diseño o lo creas desde cero?",
        answer:
          "Ambas opciones. Si tienes Figma o guía de marca, se utiliza. Si no, se diseña desde cero según tu negocio y objetivos.",
      },
      {
        question: "¿Podré actualizar el contenido después?",
        answer:
          "Sí. Incluye CMS o documentación para actualizar textos e imágenes sin tocar código.",
      },
      {
        question: "¿Cuántas revisiones incluye?",
        answer:
          "Dos rondas de revisión incluidas. Las adicionales se presupuestan aparte.",
      },
      {
        question: "¿Diseñas también para móvil?",
        answer:
          "Sí. El enfoque es mobile-first desde el inicio.",
      },
    ],
    useCases: [
      "Clínica que necesita una presencia profesional para generar confianza.",
      "Freelancer cuya web ya no refleja la calidad de su trabajo.",
      "Rebranding completo de una empresa.",
      "Startup que necesita una web presentable para inversores.",
    ],
  },

  {
    id: "speed-optimization",
    title: "Optimización de Velocidad",
    description: "Mejoras en tiempos de carga para UX y SEO.",
    cta: "Acelerar mi web",
    tag: "speed-optimization",
    points: [
      "Auditoría completa con Lighthouse y Core Web Vitals.",
      "Compresión de imágenes y formatos modernos (WebP, AVIF).",
      "Code splitting, lazy loading y reducción de bundle size.",
      "Estrategias de caché y configuración de CDN.",
      "Objetivo de puntuación 90+ en PageSpeed Insights.",
    ],
    heroQuestion: "¿Una web lenta te está costando clientes cada día?",
    whyItMatters:
      "El 53% de usuarios móviles abandona una web que tarda más de 3 segundos en cargar. Además, la velocidad es un factor directo de posicionamiento en Google.",
    factors: [
      {
        title: "Core Web Vitals",
        description:
          "Optimización de LCP, INP y CLS para mejorar la experiencia de usuario.",
      },
      {
        title: "Optimización de imágenes",
        description:
          "Compresión y conversión a formatos modernos sin pérdida visible de calidad.",
      },
      {
        title: "Tamaño del JavaScript",
        description:
          "Reducción de dependencias, tree shaking y code splitting.",
      },
      {
        title: "Caché y CDN",
        description:
          "Entrega de recursos desde ubicaciones cercanas al usuario.",
      },
      {
        title: "Tiempo de servidor",
        description:
          "Optimización de backend, queries y compresión de respuestas.",
      },
    ],
    benefits: [
      "Mejor posicionamiento en Google.",
      "Menor tasa de rebote.",
      "Mayor conversión.",
      "Menor coste de infraestructura.",
      "Mejora medible en PageSpeed Insights.",
    ],
    faqs: [
      {
        question: "¿Cómo sé si mi web es lenta?",
        answer:
          "Usa Google PageSpeed Insights. Menos de 70 en móvil indica problemas.",
      },
      {
        question: "¿Rompe el diseño?",
        answer:
          "No. Solo se optimiza la capa técnica sin afectar el diseño visual.",
      },
      {
        question: "¿Cuánto mejora?",
        answer:
          "Entre 40% y 70% en la mayoría de casos.",
      },
      {
        question: "¿Es mantenimiento continuo?",
        answer:
          "No, es una optimización puntual con revisiones opcionales.",
      },
    ],
    useCases: [
      "E-commerce con carga lenta que pierde ventas.",
      "Web con buen contenido pero mal SEO técnico.",
      "Blog con tráfico alto y baja retención.",
      "Landing pages de ads con bajo rendimiento.",
    ],
  },

  {
    id: "mobile-adaptation",
    title: "Adaptación Móvil",
    description: "Webs que funcionan perfectamente en cualquier dispositivo.",
    cta: "Hacer mi web móvil",
    tag: "mobile-adaptation",
    points: [
      "Diseño responsive con CSS moderno.",
      "Interacción táctil optimizada.",
      "Tipografía y espaciado adaptados.",
      "Pruebas en iOS y Android.",
      "Enfoque mobile-first.",
    ],
    heroQuestion: "¿Estás perdiendo más de la mitad de tus visitantes en móvil?",
    whyItMatters:
      "Más del 60% del tráfico es móvil. Una web no adaptada pierde usuarios inmediatamente.",
    factors: [
      {
        title: "Responsive real",
        description:
          "Adaptación completa a cualquier pantalla.",
      },
      {
        title: "Interacción táctil",
        description:
          "Diseño para uso con dedos.",
      },
      {
        title: "Rendimiento móvil",
        description:
          "Optimización para redes lentas.",
      },
      {
        title: "Pruebas reales",
        description:
          "Testing en dispositivos físicos.",
      },
      {
        title: "Mobile-first",
        description:
          "Diseño desde móvil a desktop.",
      },
    ],
    benefits: [
      "Sin pérdida de usuarios móviles.",
      "Mejor SEO.",
      "Mejor experiencia.",
      "Mayor retención.",
      "Consistencia en todos los dispositivos.",
    ],
    faqs: [
      {
        question: "Se ve bien en mi móvil, ¿por qué cambiarlo?",
        answer:
          "Un solo dispositivo no representa todos los casos reales.",
      },
      {
        question: "¿Es rediseño?",
        answer:
          "No, es adaptación.",
      },
      {
        question: "¿Afecta desktop?",
        answer:
          "No.",
      },
      {
        question: "¿Cómo se prueba?",
        answer:
          "Emuladores y dispositivos reales.",
      },
    ],
    useCases: [
      "Restaurante con menú ilegible en móvil.",
      "Formulario que no funciona en teléfonos.",
      "Alta tasa de rebote móvil.",
      "Web antigua sin responsive.",
    ],
  },

  {
    id: "ux",
    title: "Mejora de UX",
    description: "Flujos optimizados para mejorar conversión.",
    cta: "Mejorar UX",
    tag: "ux",
    points: [
      "Análisis de flujos de usuario.",
      "Evaluación heurística.",
      "Simplificación de navegación.",
      "CTAs claros.",
      "Tests de usabilidad.",
    ],
    heroQuestion: "¿Los usuarios entran y se van sin hacer nada?",
    whyItMatters:
      "Sin UX no hay conversión.",
    factors: [
      {
        title: "Flujo de usuario",
        description:
          "Identificación de puntos de abandono.",
      },
      {
        title: "Arquitectura de información",
        description:
          "Estructura clara de contenido.",
      },
      {
        title: "CTAs",
        description:
          "Acciones claras por página.",
      },
      {
        title: "Reducción de fricción",
        description:
          "Menos ruido, más claridad.",
      },
      {
        title: "Heurística",
        description:
          "Evaluación de usabilidad estándar.",
      },
    ],
    benefits: [
      "Más conversiones.",
      "Menos soporte.",
      "Más claridad.",
      "Menor coste de adquisición.",
      "Mejor experiencia.",
    ],
    faqs: [
      {
        question: "¿Cómo detectáis problemas de UX?",
        answer:
          "Mediante análisis heurístico, flujos de usuario y revisión de analítica.",
      },
      {
        question: "¿Cambiais el diseño visual?",
        answer:
          "Solo si afecta a la usabilidad.",
      },
      {
        question: "¿Cómo se mide el impacto?",
        answer:
          "Comparando métricas antes y después (conversiones, rebote, etc.).",
      },
      {
        question: "¿Por qué no convierten mis visitas?",
        answer:
          "Normalmente por problemas de UX como falta de claridad o fricción en el flujo.",
      },
    ],
    useCases: [
      "SaaS con registros pero poca activación.",
      "Clínica con tráfico pero pocos contactos.",
      "E-commerce con abandono de carrito.",
      "Portfolio sin solicitudes de contacto.",
    ],
  },

  {
    id: "accessibility",
    title: "Accesibilidad Web",
    description: "Cumplimiento WCAG para todos los usuarios.",
    cta: "Hacer accesible mi web",
    tag: "accessibility",
    points: [
      "Auditoría WCAG 2.1 AA.",
      "HTML semántico y ARIA.",
      "Navegación por teclado.",
      "Contraste de color adecuado.",
      "Compatibilidad con lectores de pantalla.",
    ],
    heroQuestion: "¿Tu web excluye a 1 de cada 6 usuarios?",
    whyItMatters:
      "La accesibilidad es un requisito legal y de negocio en muchos países.",
    factors: [
      {
        title: "WCAG AA",
        description:
          "Cumplimiento de estándares internacionales.",
      },
      {
        title: "HTML semántico",
        description:
          "Estructura clara para tecnologías asistivas.",
      },
      {
        title: "Teclado",
        description:
          "Navegación sin ratón.",
      },
      {
        title: "Screen readers",
        description:
          "Compatibilidad total.",
      },
      {
        title: "Contraste",
        description:
          "Legibilidad para todos los usuarios.",
      },
    ],
    benefits: [
      "Mayor alcance.",
      "Menor riesgo legal.",
      "Mejor SEO.",
      "Mejor UX general.",
      "Cumplimiento normativo.",
    ],
    faqs: [
      {
        question: "¿Es obligatorio por ley?",
        answer:
          "Depende del país y tipo de negocio, pero cada vez es más exigido.",
      },
      {
        question: "¿Cambia el diseño?",
        answer:
          "Normalmente no, son ajustes técnicos.",
      },
      {
        question: "¿Qué nivel se busca?",
        answer:
          "WCAG 2.1 AA como estándar.",
      },
      {
        question: "¿Recibo informe?",
        answer:
          "Sí, con todos los cambios realizados.",
      },
    ],
    useCases: [
      "Sector público o empresas reguladas.",
      "Negocios con reclamaciones legales.",
      "Clínicas con usuarios mayores.",
      "Expansión a mercados regulados.",
    ],
  },

  {
    id: "animations",
    title: "Animaciones e Interactividad",
    description: "Microinteracciones que mejoran la experiencia sin afectar el rendimiento.",
    cta: "Dar vida a mi web",
    tag: "animations",
    points: [
      "Animaciones con Framer Motion o GSAP.",
      "Microinteracciones en UI.",
      "Transiciones suaves.",
      "Soporte de reduced motion.",
      "Skeleton loaders.",
    ],
    heroQuestion: "¿Tu web se siente estática y sin vida?",
    whyItMatters:
      "Las animaciones mejoran la percepción del producto y guían la atención.",
    factors: [
      {
        title: "Animación con propósito",
        description:
          "Solo se anima lo que aporta valor.",
      },
      {
        title: "Rendimiento",
        description:
          "Uso de GPU y CSS optimizado.",
      },
      {
        title: "Reduced motion",
        description:
          "Respeto a accesibilidad.",
      },
      {
        title: "Scroll animations",
        description:
          "Revelado progresivo de contenido.",
      },
      {
        title: "Microinteracciones",
        description:
          "Feedback inmediato al usuario.",
      },
    ],
    benefits: [
      "Mejor percepción de calidad.",
      "Mayor retención.",
      "Experiencia más fluida.",
      "Mejor feedback visual.",
      "Compatible con móvil.",
    ],
    faqs: [
      {
        question: "¿Las animaciones afectan al rendimiento?",
        answer:
          "Si se implementan correctamente, no.",
      },
      {
        question: "¿Se pueden desactivar?",
        answer:
          "Sí, con prefers-reduced-motion.",
      },
      {
        question: "¿Serán exageradas?",
        answer:
          "No, se ajustan a un estilo sutil o marcado según el proyecto.",
      },
      {
        question: "¿Funcionan en móvil?",
        answer:
          "Sí, adaptadas a rendimiento y batería.",
      },
    ],
    useCases: [
      "Agencias creativas.",
      "SaaS que busca interfaz más pulida.",
      "Portfolios modernos.",
      "Landing pages dinámicas.",
    ],
  },

  {
    id: "redesign",
    title: "Rediseño Web",
    description: "Modernización de webs antiguas sin perder identidad.",
    cta: "Modernizar mi web",
    tag: "redesign",
    points: [
      "Auditoría completa.",
      "Nuevo diseño moderno.",
      "Migración de contenido.",
      "Mejor estructura.",
      "SEO preservado.",
    ],
    heroQuestion: "¿Tu web es más antigua que tu último cliente?",
    whyItMatters:
      "Una web antigua reduce confianza y conversiones.",
    factors: [
      {
        title: "Auditoría",
        description:
          "Análisis del estado actual.",
      },
      {
        title: "SEO",
        description:
          "Preservación de rankings.",
      },
      {
        title: "Migración",
        description:
          "Sin pérdida de contenido.",
      },
      {
        title: "Stack moderno",
        description:
          "Tecnologías actuales.",
      },
      {
        title: "Evolución de marca",
        description:
          "Modernización sin perder identidad.",
      },
    ],
    benefits: [
      "Mejor primera impresión.",
      "Mejor SEO.",
      "Mayor conversión.",
      "Más mantenible.",
      "Base sólida.",
    ],
    faqs: [
      {
        question: "¿Se pierden rankings?",
        answer:
          "No si se gestionan bien redirecciones y SEO.",
      },
      {
        question: "¿Cuánto tarda?",
        answer:
          "Entre 4 y 8 semanas normalmente.",
      },
      {
        question: "¿Necesito nuevo contenido?",
        answer:
          "No necesariamente, se puede migrar el existente.",
      },
      {
        question: "¿Se cae la web?",
        answer:
          "No, se trabaja en entorno de staging.",
      },
    ],
    useCases: [
      "Web antigua sin actualizar.",
      "Rebranding.",
      "Negocio en crecimiento.",
      "Competencia superior en diseño.",
    ],
  },

  {
    id: "live-chat",
    title: "Chat en Vivo",
    description: "Integración de chat para atención en tiempo real.",
    cta: "Añadir chat",
    tag: "live-chat",
    points: [
      "Integración con Intercom, Crisp o Tawk.to.",
      "Widget personalizado.",
      "Mensajes automáticos.",
      "Optimización móvil.",
      "Analítica de conversaciones.",
    ],
    heroQuestion: "¿Pierdes clientes por no responder a tiempo?",
    whyItMatters:
      "El chat convierte usuarios con intención inmediata.",
    factors: [
      {
        title: "Plataforma",
        description:
          "Selección según necesidades.",
      },
      {
        title: "Widget personalizado",
        description:
          "Integración visual con la web.",
      },
      {
        title: "Automatización",
        description:
          "Mensajes y formularios offline.",
      },
      {
        title: "Móvil",
        description:
          "Optimizado para teléfonos.",
      },
      {
        title: "Analítica",
        description:
          "Datos de interacción.",
      },
    ],
    benefits: [
      "Más leads.",
      "Respuestas inmediatas.",
      "Mejor conversión.",
      "Mayor confianza.",
      "Datos de usuario.",
    ],
    faqs: [
      {
        question: "¿Hace falta estar siempre conectado?",
        answer:
          "No, hay automatizaciones y formularios offline.",
      },
      {
        question: "¿Qué plataforma es mejor?",
        answer:
          "Depende del caso: Crisp, Intercom o Tawk.to.",
      },
      {
        question: "¿Afecta al rendimiento?",
        answer:
          "Se carga de forma asíncrona sin bloquear la web.",
      },
      {
        question: "¿Qué datos se pueden ver?",
        answer:
          "Página actual, historial y dispositivo del usuario.",
      },
    ],
    useCases: [
      "Clínicas con dudas frecuentes.",
      "B2B que necesita cerrar leads rápido.",
      "E-commerce con dudas pre-compra.",
      "Negocios con soporte lento por email.",
    ],
  },

  {
    id: "internationalization",
    title: "Internacionalización y Traducción",
    description: "Webs multilingües para mercados globales.",
    cta: "Expandir internacionalmente",
    tag: "internationalization",
    points: [
      "Configuración i18n.",
      "Selector de idioma.",
      "Soporte RTL.",
      "SEO por idioma.",
      "Plataformas de traducción.",
    ],
    heroQuestion: "¿El idioma limita tu mercado?",
    whyItMatters:
      "Los usuarios convierten más en su idioma nativo.",
    factors: [
      {
        title: "Arquitectura i18n",
        description:
          "Estructura preparada para múltiples idiomas.",
      },
      {
        title: "SEO internacional",
        description:
          "URLs y hreflang correctos.",
      },
      {
        title: "RTL",
        description:
          "Soporte de idiomas con lectura inversa.",
      },
      {
        title: "Traducción",
        description:
          "Flujos externos de traducción.",
      },
      {
        title: "Detección automática",
        description:
          "Idioma según navegador.",
      },
    ],
    benefits: [
      "Acceso a nuevos mercados.",
      "SEO global.",
      "Mejor experiencia internacional.",
      "Escalabilidad.",
      "Sin necesidad de rehacer el sitio.",
    ],
    faqs: [
      {
        question: "¿Es solo traducción?",
        answer:
          "No, incluye arquitectura i18n completa.",
      },
      {
        question: "¿Se puede añadir más idiomas después?",
        answer:
          "Sí, si está bien estructurado desde el inicio.",
      },
      {
        question: "¿Quién traduce?",
        answer:
          "Equipo propio o cliente mediante plataforma.",
      },
      {
        question: "¿Google indexa idiomas separados?",
        answer:
          "Sí, con hreflang y rutas por idioma.",
      },
    ],
    useCases: [
      "SaaS expandiéndose a Europa.",
      "Clínica en zona multicultural.",
      "E-commerce internacional.",
      "Negocios con audiencia global.",
    ],
  },
],

 Backend: [
  {
    id: "rest-api",
    title: "Desarrollo de API REST",
    description: "APIs robustas y escalables para conectar tus servicios y plataformas.",
    cta: "Construir mi API",
    tag: "rest-api",
    points: [
      "Diseño de API REST siguiendo buenas prácticas del sector.",
      "Autenticación y autorización con JWT u OAuth2.",
      "Documentación completa con Swagger / OpenAPI.",
      "Limitación de peticiones, manejo de errores y validación de datos.",
      "Estrategia de versionado para mantenimiento a largo plazo.",
    ],
    heroQuestion: "¿Tus sistemas funcionan por separado sin comunicarse entre sí?",
    whyItMatters:
      "Una API bien diseñada es la base de cualquier producto digital moderno. Sin ella, tu frontend, app móvil, herramientas externas y sistemas internos no pueden comunicarse, generando trabajo manual, duplicación de datos e integraciones frágiles.",
    factors: [
      {
        title: "Diseño orientado a recursos",
        description:
          "Los endpoints se estructuran alrededor de recursos y verbos HTTP, siguiendo convenciones REST para facilitar su uso.",
      },
      {
        title: "Autenticación y autorización",
        description:
          "JWT u OAuth2 para asegurar acceso controlado mediante roles y permisos.",
      },
      {
        title: "Validación y manejo de errores",
        description:
          "Cada petición se valida antes de procesarse y los errores devuelven respuestas estructuradas y consistentes.",
      },
      {
        title: "Limitación de peticiones",
        description:
          "Protección contra abuso, scraping o sobrecarga mediante rate limiting.",
      },
      {
        title: "Documentación",
        description:
          "Documentación OpenAPI generada automáticamente para facilitar la integración.",
      },
    ],
    benefits: [
      "Un único origen de datos para web, móvil y terceros.",
      "Desarrollo más rápido de nuevas funcionalidades.",
      "Integración sencilla con socios o clientes externos.",
      "Evolución del sistema sin romper integraciones existentes.",
      "Menos errores por desacoplar frontend y backend.",
    ],
    faqs: [
      {
        question: "¿Necesito una API si ya tengo una web?",
        answer:
          "No es imprescindible si solo tienes una web simple, pero es necesaria si planeas apps móviles, integraciones o expansión del sistema.",
      },
      {
        question: "¿REST o GraphQL?",
        answer:
          "REST es más simple y estándar. GraphQL es útil cuando los clientes necesitan datos muy distintos. En la mayoría de casos se empieza con REST.",
      },
      {
        question: "¿Cómo gestionas cambios incompatibles?",
        answer:
          "Se usan versiones (/v1, /v2) para mantener compatibilidad con sistemas existentes.",
      },
      {
        question: "¿La documentación se actualiza sola?",
        answer:
          "Sí, se genera desde el código mediante OpenAPI.",
      },
    ],
    useCases: [
      "Apps web y móviles compartiendo datos.",
      "Integraciones con terceros.",
      "Migración desde monolito a arquitectura moderna.",
      "SaaS con exposición de datos a clientes.",
    ],
  },

  {
    id: "payment-gateways",
    title: "Pasarelas de Pago",
    description: "Integraciones seguras con Stripe, PayPal y otros proveedores.",
    cta: "Aceptar pagos online",
    tag: "payment-gateways",
    points: [
      "Integración con Stripe o PayPal para pagos únicos y suscripciones.",
      "Checkout seguro compatible con PCI.",
      "Gestión de webhooks para confirmaciones y reembolsos.",
      "Facturas y recibos automáticos.",
      "Soporte multimoneda.",
    ],
    heroQuestion: "¿Estás perdiendo ventas por no aceptar pagos online?",
    whyItMatters:
      "Cada fricción en el checkout reduce conversiones. Un sistema de pago lento o confuso impacta directamente en ingresos.",
    factors: [
      {
        title: "Selección de proveedor",
        description:
          "Stripe como opción principal por su cobertura global y facilidad de uso.",
      },
      {
        title: "Cumplimiento PCI",
        description:
          "Los datos de tarjeta nunca pasan por tu servidor mediante tokenización.",
      },
      {
        title: "Webhooks fiables",
        description:
          "Eventos de pago gestionados con idempotencia para evitar duplicados.",
      },
      {
        title: "Suscripciones",
        description:
          "Soporte completo para pagos recurrentes y gestión de planes.",
      },
      {
        title: "Multimoneda",
        description:
          "Cobros adaptados automáticamente a la moneda del usuario.",
      },
    ],
    benefits: [
      "Cobros automáticos sin procesos manuales.",
      "Más conversiones en checkout.",
      "Ingresos recurrentes con suscripciones.",
      "Menos carga administrativa.",
      "Historial completo de pagos.",
    ],
    faqs: [
      {
        question: "¿Stripe funciona en España?",
        answer:
          "Sí, soporta EUR y operativa completa en España.",
      },
      {
        question: "¿Qué pasa si falla un pago?",
        answer:
          "Se ejecutan webhooks y reintentos automáticos.",
      },
      {
        question: "¿Puedo usarlo sin empresa?",
        answer:
          "Sí, como autónomo o particular con verificación de identidad.",
      },
      {
        question: "¿Cómo funcionan los reembolsos?",
        answer:
          "Se gestionan desde Stripe o panel administrativo.",
      },
    ],
    useCases: [
      "Clínicas con reservas pagadas.",
      "Freelancers que cobran online.",
      "SaaS con suscripciones.",
      "E-commerce con checkout optimizado.",
    ],
  },

  {
    id: "bookings",
    title: "Reservas y Citas",
    description: "Sistema de reservas online sin llamadas ni emails.",
    cta: "Configurar reservas",
    tag: "bookings",
    points: [
      "Calendario con disponibilidad en tiempo real.",
      "Recordatorios automáticos por email o SMS.",
      "Sincronización con Google Calendar.",
      "Reprogramación y cancelación automática.",
      "Panel de administración de citas.",
    ],
    heroQuestion: "¿Cuántas citas pierdes por no tener reservas online?",
    whyItMatters:
      "Los usuarios quieren reservar en cualquier momento. Sin sistema automático, pierdes clientes fuera de horario.",
    factors: [
      {
        title: "Disponibilidad en tiempo real",
        description:
          "Sincronización automática con calendarios externos.",
      },
      {
        title: "Recordatorios",
        description:
          "Reducción de ausencias mediante notificaciones automáticas.",
      },
      {
        title: "Reprogramación",
        description:
          "Los usuarios pueden cambiar su cita sin intervención manual.",
      },
      {
        title: "Reglas personalizadas",
        description:
          "Bloqueo de fechas, tiempos mínimos y buffers entre citas.",
      },
      {
        title: "Panel admin",
        description:
          "Gestión centralizada de todas las reservas.",
      },
    ],
    benefits: [
      "Reservas 24/7.",
      "Menos ausencias.",
      "Sin conflictos de calendario.",
      "Menos trabajo manual.",
      "Mejor experiencia de usuario.",
    ],
    faqs: [
      {
        question: "¿Se puede reservar sin llamar?",
        answer: "Sí, completamente automático.",
      },
      {
        question: "¿Puedo bloquear fechas?",
        answer: "Sí, desde el panel.",
      },
      {
        question: "¿Se puede cobrar al reservar?",
        answer: "Sí, integración con pagos.",
      },
      {
        question: "¿Qué pasa si no asisten?",
        answer: "Recordatorios y pagos anticipados reducen ausencias.",
      },
    ],
    useCases: [
      "Clínicas.",
      "Consultores.",
      "Centros de estética.",
      "Servicios profesionales.",
    ],
  },

  {
    id: "forms-leads",
    title: "Formularios y Captación de Leads",
    description: "Captura y gestión automática de clientes potenciales.",
    cta: "Captar más leads",
    tag: "forms-leads",
    points: [
      "Formularios con lógica condicional.",
      "Envío automático a CRM o email.",
      "Protección anti-spam.",
      "Puntuación de leads.",
      "Panel de gestión de contactos.",
    ],
    heroQuestion: "¿Estás perdiendo clientes por formularios básicos?",
    whyItMatters:
      "Un formulario simple no gestiona leads, solo los envía. Sin seguimiento, se pierden oportunidades.",
    factors: [
      {
        title: "Diseño de formularios",
        description:
          "Formularios optimizados para conversión.",
      },
      {
        title: "Routing",
        description:
          "Envío automático al canal correcto.",
      },
      {
        title: "Anti-spam",
        description:
          "Protección sin fricción para el usuario.",
      },
      {
        title: "Lead scoring",
        description:
          "Priorización automática de contactos.",
      },
      {
        title: "Dashboard",
        description:
          "Gestión centralizada de leads.",
      },
    ],
    benefits: [
      "Ningún lead perdido.",
      "Respuesta más rápida.",
      "Mejor priorización.",
      "Historial completo.",
      "Menos trabajo manual.",
    ],
    faqs: [
      {
        question: "¿Solo emails no son suficientes?",
        answer: "No, no hay seguimiento ni trazabilidad.",
      },
      {
        question: "¿Se integra con CRM?",
        answer: "Sí, con HubSpot, Salesforce, etc.",
      },
      {
        question: "¿Cómo evitas spam?",
        answer: "Honeypots y reCAPTCHA.",
      },
      {
        question: "¿Campos dinámicos?",
        answer: "Sí, lógica condicional.",
      },
    ],
    useCases: [
      "Clínicas.",
      "Servicios B2B.",
      "Negocios con alto volumen de consultas.",
      "Empresas con leads no organizados.",
    ],
  },

  {
    id: "authentication",
    title: "Autenticación y Usuarios",
    description: "Sistemas seguros de login y gestión de usuarios.",
    cta: "Añadir login",
    tag: "authentication",
    points: [
      "Login con email o redes sociales.",
      "2FA opcional.",
      "Recuperación de contraseña.",
      "Gestión de sesiones.",
      "Perfiles de usuario.",
    ],
    heroQuestion: "¿Tu sistema tiene usuarios pero no control de acceso?",
    whyItMatters:
      "Sin autenticación segura hay riesgos de seguridad y pérdida de datos.",
    factors: [
      {
        title: "Métodos de login",
        description: "Email, Google, Apple, magic links.",
      },
      {
        title: "Tokens",
        description: "JWT con refresh seguro.",
      },
      {
        title: "2FA",
        description: "Capa extra de seguridad.",
      },
      {
        title: "Flujos de cuenta",
        description: "Verificación y recuperación.",
      },
      {
        title: "Seguridad",
        description: "Protección contra ataques comunes.",
      },
    ],
    benefits: [
      "Seguridad de datos.",
      "Menos fricción de acceso.",
      "Cumplimiento GDPR.",
      "Escalabilidad.",
      "Autogestión de usuarios.",
    ],
    faqs: [
      {
        question: "¿Auth0 o propio?",
        answer: "Depende del caso, normalmente servicios gestionados.",
      },
      {
        question: "¿Social login es seguro?",
        answer: "Sí, suele ser más seguro.",
      },
      {
        question: "¿Auth vs autorización?",
        answer: "Identidad vs permisos.",
      },
      {
        question: "¿GDPR?",
        answer: "Soporte de borrado y exportación.",
      },
    ],
    useCases: [
      "SaaS.",
      "Portales de clientes.",
      "Plataformas multiusuario.",
      "Áreas privadas.",
    ],
  },
]
}