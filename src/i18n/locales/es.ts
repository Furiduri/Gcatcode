import type { Dictionary } from "../types";

export default {
  meta: {
    home: {
      title: "Jorge Osvaldo Perez Mendoza | Portafolio y CV",
      description:
        "Ingeniero en Desarrollo de Software con licencia profesional y más de {years} años de experiencia creando sistemas backend de alto rendimiento, APIs web y soluciones empresariales en la nube.",
    },
    projects: {
      title: "Proyectos y casos reales | GCatcode",
      description:
        "Páginas web y plataformas hechas por GCatcode en Guadalajara, como Crotona Pizza & Café y Juegalajara: el reto, lo que construimos y el resultado de cada proyecto.",
    },
    academy: {
      title: "Academy: aprende con nosotros | GCatcode",
      description:
        "Aprende un tema paso a paso con sitios interactivos y gratuitos de GCatcode: explicaciones, casos y ejercicios para practicar, sin registro.",
    },
    landing: {
      title: "GCatcode | Páginas web en Guadalajara para crecer tu negocio",
      description:
        "Hacemos crecer tu negocio con páginas web y apps en Guadalajara y Zapopan: del emprendimiento a la empresa, a tu presupuesto y con la primera cita gratis.",
    },
    terms: {
      title: "Términos y condiciones | GCatcode",
      description:
        "Términos y condiciones de los servicios de GCatcode: precios con IVA incluido, desarrollo por ciclos, garantía de {warrantyDays} días y legislación aplicable.",
    },
    privacy: {
      title: "Aviso de privacidad | GCatcode",
      description:
        "Aviso de privacidad integral de GCatcode: qué datos personales recabamos, para qué los usamos y cómo ejercer tus derechos ARCO.",
    },
    shareImageAlt: {
      business: "Logo de GCatcode con el texto: Páginas web en Guadalajara para crecer tu negocio",
      cv: "Logo de GCatcode con el nombre de Jorge Osvaldo Perez Mendoza, Software Development Engineer",
    },
  },
  nav: {
    home: "Inicio",
    projects: "Proyectos",
    academy: "Academy",
    about: "Sobre mí",
    menu: "Menú",
    switchLanguage: "Cambiar idioma",
    mainNav: "Navegación principal",
    brandHome: "GCatcode, ir al inicio",
    services: "Servicios",
    method: "Método",
    websites: "Sitios web",
    faq: "Preguntas",
    contactCta: "Cita gratis",
  },
  hero: {
    avatarAlt: "Logo de GCatCode - Jorge Osvaldo Perez Mendoza",
    greeting: "Hola, soy",
    headline: "Ingeniero en Desarrollo de Software | Desarrollador Backend .NET con liderazgo técnico",
    summary: {
      lead: "Ingeniero en Desarrollo de Software con licencia profesional y más de {years} años de experiencia desarrollando, evolucionando y manteniendo aplicaciones empresariales con C#, .NET y SQL Server: stored procedures transaccionales, reportes de alto volumen e integraciones con MES, SAP y Okta. Lidero entregas de Sprint, revisiones de código y estándares de calidad, y aplico",
      highlight: "IA al desarrollo con agentes (Claude Code)",
      trail: "en todo el ciclo de vida del software, con revisión humana de cada entrega.",
    },
    viewExperience: "Ver Experiencia",
    contact: "Contáctame",
  },
  sections: {
    experience: "Experiencia Laboral",
    featuredProjects: "Proyectos Destacados y Liderazgo",
    education: "Educación y Credenciales",
    skills: "Habilidades Técnicas",
  },
  experience: {
    resser: {
      role: "Middle Backend Developer",
      bullets: [
        "Diseño y desarrollo de Web APIs RESTful en C# y .NET 8 para servicios críticos de telemetría y gestión de flotas.",
        "Responsable del módulo de generación de reportes: mantenimiento y evolución de la librería interna para generar archivos XML y CSV, formatear datos, dividir en hojas y particionar archivos de más de 100 MB.",
        "Acceso a datos con Entity Framework Core + LINQ para operaciones simples y Dapper para consultas complejas con múltiples JOIN, ganando control sobre el SQL ejecutado y reduciendo bloqueos en la base de datos.",
        "SQL Server: consultas T-SQL complejas y stored procedures para el procesamiento de datos de reportes, optimizados con análisis de planes de ejecución.",
        "Procesos en segundo plano y pipelines de reportes con Azure Functions y servicios de Azure.",
        "Liderazgo técnico de entregas de Sprint e integración continua con Azure DevOps y Git, estableciendo estándares de revisión de código y pruebas QA que redujeron los errores en producción.",
        "Mantenimiento y versionado semántico de librerías internas consumidas por otros proyectos (NuGet y referencia directa).",
      ],
    },
    jabil: {
      role: "Programmer Analyst I",
      bullets: [
        "Evolución y mantenimiento de aplicaciones web empresariales (ASP.NET MVC y Web Forms) y APIs internas con .NET Framework (C#) y SQL Server.",
        "Responsable del diseño técnico de cada solución a partir de los requerimientos: estructura de base de datos, validaciones, seguridad y frontend (UX/UI), partiendo de un baseline de proyecto estandarizado.",
        "Desarrollo de stored procedures transaccionales (estándar de la empresa para todo acceso a datos) en procesos por lotes y secuencias de pasos sobre múltiples tablas, garantizando la integridad ante fallos.",
        "Integraciones con Sistemas de Ejecución de Manufactura (MES) y SAP: flujos de datos, interfaces y reportes para operaciones de manufactura; scripts y modificación de procesos del MES con Visual Basic.",
        "Creación de una librería compartida de autenticación y gestión de usuarios con Okta y Windows Identity; consumo y mantenimiento de DLLs internas, heredadas y de terceros.",
        "Frontend con Angular durante un año, además de ASP.NET MVC y Web Forms.",
        "Documentación técnica de arquitectura, especificaciones de APIs y manuales de usuario; pruebas funcionales y de regresión.",
        "Trabajo con equipos distribuidos e internacionales en entornos ágiles, desplegando en servidores IIS.",
      ],
    },
    talentNetwork: {
      role: "General Incident Leader",
      bullets: [
        "Líder del área de incidencias en todas las ediciones realizadas en Expo Guadalajara de la convención de innovación tecnológica más grande de Latinoamérica (más de 40,000 asistentes).",
        "Capacitación del personal de apoyo, gestión de horarios y asignación de actividades.",
        "Estrategias que redujeron los tiempos de espera y las incidencias repetitivas, con análisis de causa raíz y planes de mitigación y resolución.",
        "Coordinación de equipos multidisciplinarios bajo alta presión, con protocolos de resolución rápida y privacidad de datos.",
      ],
    },
  },
  projects: {
    petMePhone: {
      description:
        "Aplicación Móvil con IA. Desarrollo de aplicación de overlay para tareas en Android aplicando el ciclo completo de Ingeniería de IA (síntesis de requerimientos, generación de assets, arquitectura de código, pruebas y cumplimiento normativo).",
      tags: ["Android", "IA", "Móvil"],
    },
    jalapenoLab: {
      description:
        "Jalapeño Store. Colectivo diseñado para dar a los juegos latinoamericanos el escaparate que merecen, impulsando la industria local al conectar autores, tiendas y jugadores. Participo como gestor y coordinador de eventos.",
      tags: ["Gestión de Eventos", "Comunidad", "Juegos de Mesa"],
    },
    juegalajara: {
      description:
        "Plataforma y Comunidad. Desarrollador principal y gestor del sitio web oficial. Miembro del comité organizador encargado del funcionamiento de la comunidad, así como de la coordinación y gestión de eventos sociales.",
      tags: ["Frontend", "Comunidad", "Gestión de Eventos"],
    },
    creepyBoardDay: {
      description:
        "Sitio de evento y manual de juego. Desarrollo del sitio del evento de Halloween de Juegalajara y del manual del juego de roles ocultos creado para esa noche, con reserva por WhatsApp, itinerario en tiempo real y buscador de roles.",
      tags: ["Astro", "Eventos", "Juegos de Mesa"],
    },
    crotona: {
      description:
        "Página web para negocio local. Sitio de una página para una pizzería de Chapalita que llevaba tiempo sin página web: invita a preguntar por WhatsApp por la comida del día, con SEO local, dominio propio y logo vectorizado.",
      tags: ["Astro", "SEO local", "Negocio local"],
    },
    eclipse: {
      description:
        "Página web para servicios de bienestar. Sitio de psicología y chamanismo en Ciudad Granja, Zapopan: servicios presenciales y en línea, videos en una ventana con marco dorado y citas por WhatsApp, con SEO por página, dominio propio e identidad de marca.",
      tags: ["Astro", "SEO", "Identidad de marca"],
    },
    giftTree: {
      description:
        "Aplicación web interactiva. Árbol de Navidad en 3D que cada persona personaliza y comparte con un enlace: sus amigos le dejan regalos con mensajes y emojis que se abren el 25 de diciembre. Bilingüe, con varios escenarios y temas.",
      tags: ["Three.js", "Vue", "3D"],
    },
    gcatcode: {
      description:
        "Plataformas Web y Portafolio. Construcción de plataformas web responsivas utilizando Astro, Tailwind CSS y TypeScript, alcanzando métricas de alto rendimiento en Lighthouse.",
      tags: ["Astro", "Tailwind CSS", "TypeScript"],
    },
  },
  projectsPage: {
    heading: "Proyectos",
    intro:
      "Todo lo que hemos construido hasta ahora: páginas web para negocios locales, plataformas para comunidades y apps propias. Elige uno para ver el detalle.",
    backToAll: "Volver a todos los proyectos",
    visitLabel: "Visitar el proyecto",
  },
  academy: {
    title: "Academy",
    intro:
      "Temas que quisimos entender a fondo, explicados paso a paso para que tú también los aprendas. Gratis y sin registro.",
    openLabel: "Empezar con {name}",
    sites: {
      fdeAcademy: {
        title: "Aprende cómo se le vende software a una empresa",
        description:
          "Para ingenieros que trabajan cerca del cliente, o que quieren hacerlo. Sigue una venta completa, con ejercicios y un simulador donde decides tú.",
        questions: {
          role: "¿Qué hace un Forward Deployed Engineer que no hace un consultor?",
          meddpicc: "¿Qué sabes de tu cliente y qué solo supones?",
          pilot: "¿Por qué un buen piloto puede quedarse sin contrato?",
        },
      },
    },
  },
  education: {
    graduatedLabel: "Graduado",
    licenseLabel: "Cédula Profesional (Federal)",
    entries: {
      ceti: {
        degree: "Licenciatura en Ingeniería en Desarrollo de Software",
        degreeAlt: "Bachelor of Science in Software Development Engineering",
      },
      udg: {
        degree: "Técnico Profesional en Informática",
        degreeAlt: "Professional Technician in Computer Science",
      },
    },
  },
  skills: {
    categories: {
      backend: "Backend y Núcleo",
      databases: "Bases de Datos",
      integrations: "Integraciones y Seguridad",
      ai: "IA para Desarrollo y Metodologías",
      cloud: "Nube y DevOps",
      frontend: "Frontend y Desarrollo Web",
      testing: "Testing y Calidad",
    },
    terms: {
      dependencyInjection: "Inyección de Dependencias",
      restfulApis: "APIs RESTful",
      oop: "POO",
      designPatterns: "Patrones de Diseño",
      lambdaExpressions: "Expresiones Lambda",
      nTierArchitecture: "Arquitectura en N Capas",
      aiAgents: "Agentes de IA",
      aiSdlc: "Ciclo de Vida con IA (SDLC)",
      promptEngineering: "Ingeniería de Prompts y Harness",
      rapidPrototyping: "Prototipado Rápido",
      agile: "Scrum / Ágil",
      selfLearning: "Aprendizaje Continuo",
      storedProcedures: "Procedimientos Almacenados",
      views: "Vistas",
      tempTables: "Tablas Temporales y Variables de Tabla",
      transactions: "Transacciones",
      indexes: "Índices",
      queryOptimization: "Optimización con Planes de Ejecución",
      sharedLibraries: "Librerías y DLLs (NuGet)",
      semver: "Versionado Semántico (SemVer)",
      reactPersonal: "React con Axios (proyectos personales)",
      e2eTesting: "Pruebas E2E",
      codeReview: "Revisión de Código",
      qaIncidentPrevention: "QA y Prevención de Incidentes",
      technicalDocumentation: "Documentación Técnica",
    },
    showMore: "Mostrar {count} habilidades más de {category}",
    showLess: "Mostrar menos",
  },
  landing: {
    whatsappMessages: {
      general: "Hola, GCatcode. Me interesa optimizar mi negocio con tecnología y me gustaría platicar sobre mi caso.",
      freeCall:
        "Hola, GCatcode. Me gustaría agendar la cita gratuita de {minutes} minutos para platicar sobre mi negocio.",
      advisory: "Hola, GCatcode. Me interesa la asesoría técnica por hora. ¿Me pueden dar más información?",
      website:
        "Hola, GCatcode. Me interesa una página web informativa para mi negocio. ¿Me pueden enviar una cotización?",
    },
    newTabNote: "(abre WhatsApp en una pestaña nueva)",
    hero: {
      eyebrow: "Páginas web y software a tu medida en Guadalajara",
      title: "Tu negocio debería crecer, no estancarse en tareas repetitivas.",
      subtitle:
        "Creamos la tecnología que necesitas para optimizar tu tiempo. Olvídate del software complicado y caro: en GCatcode diseñamos soluciones digitales a tu medida y a tu presupuesto, paso a paso, con resultados desde la primera entrega.",
      primaryCta: "Quiero optimizar mi negocio",
      secondaryCta: "Agenda tu cita gratis",
      note: "Primera cita gratis y sin compromiso, de hasta {minutes} minutos, en línea o presencial en Zapopan y Guadalajara.",
    },
    problem: {
      title: "¿Te suena familiar?",
      intro:
        "Muchos negocios, desde emprendimientos hasta empresas en crecimiento, pierden horas cada semana por las mismas razones:",
      items: [
        {
          title: "Tareas manuales que se repiten",
          text: "Capturas, reportes y seguimientos que haces a mano una y otra vez, y que te quitan tiempo para lo importante.",
        },
        {
          title: "Información dispersa",
          text: "Datos repartidos entre hojas de cálculo, chats de WhatsApp y notas, difíciles de encontrar cuando más los necesitas.",
        },
        {
          title: "Software caro o que no se adapta",
          text: "Herramientas que pagas cada mes, pero que no se ajustan a la forma en que trabaja tu negocio.",
        },
      ],
    },
    services: {
      title: "Lo que hacemos por tu negocio",
      intro: "Soluciones digitales pensadas para tu forma de trabajar, sin tecnicismos innecesarios.",
      items: {
        web: {
          title: "Sitios y plataformas web",
          text: "Desde un sitio que presente tu negocio hasta plataformas con panel de administración para gestionar tu operación. Páginas web informativas desde ${staticFrom} MXN, IVA incluido.",
        },
        mobile: {
          title: "Aplicaciones móviles",
          text: "Apps para que tú, tu equipo o tus clientes tengan la información y las herramientas a la mano.",
        },
        desktop: {
          title: "Sistemas de escritorio a la medida",
          text: "Programas para tu computadora que automatizan procesos internos y se ajustan a tu operación.",
        },
        advisory: {
          title: "Asesoría y capacitación",
          text: "Te ayudamos a elegir, configurar y aprovechar la tecnología que ya existe, y capacitamos a tu equipo para usarla.",
        },
      },
    },
    method: {
      title: "Un método pensado para tu tranquilidad y tu presupuesto.",
      intro:
        "No te vendemos un proyecto enorme e incierto. Trabajamos por ciclos cortos y claros, con desarrollo rápido y entregas continuas, para que veas resultados y mantengas el control de tu inversión.",
      points: {
        cycles: {
          title: "Entregas rápidas (ciclos de {cycleWeeks} semanas)",
          text: "Trabajamos en periodos fijos de {cycleDays} días hábiles; recibes avances constantes sin esperar meses.",
        },
        results: {
          title: "Pagas por resultados, no por horas",
          text: "Pagas por módulo, y cada uno se entrega funcionando, listo para usar en tu negocio (web, móvil o escritorio).",
        },
        flexibility: {
          title: "Flexibilidad total",
          text: "¿Tuviste una idea nueva? Si aún no empezamos un módulo, lo cambiamos: solo ajustamos su cotización, sin cargos por el cambio.",
        },
      },
    },
    projects: {
      title: "Proyectos que ya están en línea.",
      intro:
        "Páginas y plataformas que hicimos para negocios y comunidades de Guadalajara. Abre uno para ver el reto, lo que construimos y el resultado.",
      viewAll: "Ver todos los proyectos",
    },
    trust: {
      title: "Tu información y tu negocio están seguros.",
      intro:
        "Usamos Inteligencia Artificial para desarrollar más rápido y reducir costos, pero la calidad y la seguridad las garantiza la experiencia humana.",
      privacy: {
        title: "Cuidamos tus datos",
        text: "Trabajamos en entornos seguros y tratamos tu información conforme a nuestro",
        linkLabel: "aviso de privacidad",
      },
      review: {
        title: "Revisión humana siempre",
        text: "Cada detalle de tu proyecto se revisa y aprueba antes de entregártelo.",
      },
      warranty: {
        title: "Garantía de {warrantyDays} días",
        text: "Corregimos sin costo cualquier error en lo entregado durante los {warrantyDays} días siguientes a la entrega.",
        linkLabel: "Consulta los términos",
      },
    },
    websites: {
      title: "Sitios web",
      intro:
        "Presenta tu negocio en internet con un sitio informativo claro, rápido y adaptado a cualquier pantalla. Sabes el precio desde el inicio y revisas cada avance antes de publicarlo.",
      card: {
        title: "Página web informativa",
        pricePrefix: "Desde",
        price: "${staticFrom} MXN",
        taxNote: "IVA incluido",
        includesLabel: "Incluye:",
        includes: [
          "Landing page personalizada",
          "Sección «Acerca de»",
          "Términos y condiciones",
          "Catálogo de productos o servicios",
          "Diseño para celular y computadora",
          "SEO básico y optimización de imágenes",
        ],
        notes: [
          "Página adicional: ${staticExtraPage} MXN, IVA incluido.",
          "Anticipo del {staticDeposit} %; el saldo se paga antes de publicar.",
          "Garantía de {warrantyDays} días.",
        ],
        termsLink: "Consulta los términos",
        cta: "Cotizar mi sitio web",
      },
    },
    freeCall: {
      title: "¿No sabes por dónde empezar? Hablemos.",
      text: "A veces, el mayor obstáculo es no saber qué tecnología necesita tu negocio. Agenda una cita gratis y sin compromiso de hasta {minutes} minutos, en línea o presencial en Zapopan y Guadalajara: escuchamos tu problema y te orientamos hacia la solución tecnológica ideal, en lenguaje claro.",
      badge: "Gratis",
      details: [
        "Hasta {minutes} minutos",
        "Atención personalizada por videollamada o en persona en Zapopan y Guadalajara",
        "Sin compromiso",
      ],
      cta: "Reservar mi cita gratis",
      advisory: {
        title: "Asesoría, capacitación y soporte técnico",
        pricePrefix: "Desde",
        price: "${rate} MXN",
        unit: "por hora",
        taxNote: "IVA incluido",
        intro: "Para cuando necesitas ayuda puntual, sin iniciar un proyecto:",
        examples: [
          "Aprender a usar una plataforma o herramienta que ya existe en el mercado.",
          "Capacitar a tu equipo de hasta {attendees} personas en las herramientas digitales de tu negocio.",
          "Resolver problemas técnicos generales con el software que ya usas.",
        ],
        scopeNote:
          "Tarifa para sesiones de hasta {attendees} personas sobre plataformas de uso común. Para grupos más grandes o sistemas empresariales, te enviamos una cotización por escrito antes de empezar.",
        cta: "Solicitar asesoría",
      },
    },
    faq: {
      title: "Preguntas frecuentes",
      items: {
        freeCall: {
          question: "¿La cita inicial tiene costo?",
          answer: "No. La cita inicial es gratis y sin compromiso, y dura hasta {minutes} minutos.",
        },
        inPerson: {
          question: "¿Atienden en persona?",
          answer:
            "Sí, en Zapopan y Guadalajara, sin costo de traslado. En otras localidades, cotizamos la sesión con los viáticos incluidos. También atendemos en línea por videollamada.",
        },
        websitePrice: {
          question: "¿Cuánto cuesta una página web informativa?",
          answer:
            "Desde ${staticFrom} MXN, IVA incluido, con landing page, sección «Acerca de», términos y condiciones y catálogo de productos o servicios, adaptada a celular y computadora, con SEO básico. Cada página adicional cuesta ${staticExtraPage} MXN. Se inicia con un anticipo del {staticDeposit} % y el saldo se paga antes de publicar.",
        },
        advisoryPrice: {
          question: "¿Cuánto cuesta la asesoría?",
          answer:
            "La asesoría, capacitación y soporte técnico cuestan desde ${rate} MXN por hora, IVA incluido. Esa tarifa base aplica a sesiones de hasta {attendees} personas sobre plataformas de uso común. Para grupos más grandes o sistemas empresariales o especializados, te enviamos una cotización por escrito antes de empezar.",
        },
        projectPayment: {
          question: "¿Cómo se paga un proyecto?",
          answer:
            "Por módulo, no por horas. El primer módulo inicia con un anticipo del {deposit} % y se liquida a su entrega; los siguientes se pagan antes de iniciarlos. Cada módulo se entrega funcionando, en ciclos de {cycleWeeks} semanas ({cycleDays} días hábiles).",
        },
        warranty: {
          question: "¿Qué cubre la garantía?",
          answer:
            "Durante los {warrantyDays} días siguientes a la entrega de cada módulo de desarrollo o página web estática, corregimos sin costo los defectos en lo entregado. No cubre funciones nuevas, cambios de alcance, fallas causadas por modificaciones de terceros ni cambios en plataformas de terceros.",
        },
        ai: {
          question: "¿Usan IA con mis datos?",
          answer:
            "Usamos Inteligencia Artificial para desarrollar más rápido, pero todo pasa por revisión humana antes de entregártelo. Tus datos se tratan conforme a nuestro aviso de privacidad.",
        },
      },
      termsLink: "Consulta los términos y condiciones",
      privacyLink: "Lee el aviso de privacidad",
    },
    finalCta: {
      title: "¿Listo para dejar atrás las tareas repetitivas?",
      text: "Cuéntanos qué le quita tiempo a tu negocio y te diremos cómo podemos ayudarte.",
      cta: "Escríbenos por WhatsApp",
      emailLabel: "¿Prefieres el correo? Escríbenos a",
    },
    images: {
      hero: "Comerciante sonriente con el pulgar arriba detrás del mostrador de su tienda",
      problem: "Escritorio cubierto de pilas de papeles y carpetas",
      services: "Dueña de negocio sonriente cobrando a un cliente en una terminal de punto de venta",
      method: "Dos personas planean un proyecto con notas adhesivas en una pared de vidrio",
    },
    photoCredits: { lead: "Fotos de", on: "en" },
  },
  notFound: {
    title: "Página no encontrada | GCatcode",
    description: "La página que buscas no existe o cambió de dirección.",
    heading: "Esta página no existe",
    text: "Puede que el enlace esté mal escrito o que la página haya cambiado de dirección. Desde aquí puedes volver al sitio.",
    homeCta: "Ir al inicio",
    cvCta: "Ver el CV",
    otherLanguage: "View the site in English",
    brandHome: "GCatcode, ir al inicio",
  },
  caseStudies: {
    juegalajara: {
      eyebrow: "Caso real",
      title: "Juegalajara: la comunidad de juegos de mesa de Guadalajara, en un solo lugar",
      intro:
        "Desarrollamos de principio a fin la plataforma web de Juegalajara. Además, conocemos la comunidad desde dentro: participamos en su coordinación, con eventos, difusión digital y alianzas con el estado y otros aliados.",
      challengeLabel: "El reto",
      challenge:
        "La información de la comunidad (eventos, sedes aliadas y grupos de juego) estaba dispersa entre chats y redes sociales, y era difícil saber qué, cuándo y dónde se jugaba.",
      solutionLabel: "Lo que construimos",
      solution: "Una plataforma web bilingüe (español e inglés) que reúne todo en un mismo sitio:",
      features: [
        "Panel de administración con inicio de sesión para gestionar eventos, sedes aliadas y grupos.",
        "Eventos recurrentes, sin tener que capturarlos una y otra vez.",
        "Opción para compartir la agenda de un día como imagen.",
        "Ambientes separados de pruebas y producción para publicar cambios con seguridad.",
      ],
      resultLabel: "El resultado",
      result:
        "La comunidad tiene un punto de referencia claro y actualizado, y el equipo organizador administra la información desde un solo panel, sin depender de mensajes dispersos.",
      stackLabel: "Tecnologías",
      linkLabel: "Visitar juegalajara.mx",
      images: {
        desktop: "Página de inicio de juegalajara.mx en una computadora",
        mobile: "Página de inicio de juegalajara.mx en un celular",
      },
    },
    creepyBoardDay: {
      eyebrow: "Caso real",
      title: "Creepy BoardDay: una noche de Halloween con juegos de mesa, de la invitación al manual del juego",
      intro:
        "Desarrollamos el sitio del evento de Halloween de Juegalajara en Leyendas Music Club y el manual del juego de roles ocultos creado para esa noche.",
      challengeLabel: "El reto",
      challenge:
        "El evento necesitaba un lugar con la fecha, la sede, el precio, el itinerario y la forma de reservar. También necesitaba un juego exclusivo cuyas reglas y roles los participantes pudieran consultar desde el celular durante la noche.",
      solutionLabel: "Lo que construimos",
      solution:
        "Un sitio estático y rápido, con todo el contenido en un solo archivo de datos que se valida al compilar:",
      features: [
        "Reserva directa por WhatsApp e Instagram, con cuenta regresiva y un itinerario que marca en tiempo real lo que está pasando.",
        "Manual del jugador con buscador de roles y preguntas frecuentes, al que se llega con el código QR del sobre.",
        "Cartas, íconos y código QR generados con código a partir de los mismos datos.",
        "Datos estructurados para buscadores, imágenes optimizadas y una navegación accesible que funciona sin JavaScript.",
      ],
      resultLabel: "El resultado",
      result:
        "Los asistentes tienen toda la información del evento y las reglas del juego en un mismo enlace, desde la invitación hasta el conteo final.",
      stackLabel: "Tecnologías",
      linkLabel: "Visitar creepyboardday.web.app",
      images: {
        desktop: "Página de inicio de creepyboardday.web.app en una computadora",
        mobile: "Página de inicio de creepyboardday.web.app en un celular",
      },
    },
    crotona: {
      eyebrow: "Caso real",
      title: "Crotona Pizza & Café: de vuelta en internet, con un camino directo al WhatsApp",
      intro:
        "Hicimos la página web de Crotona Pizza & Café, una pizzería con terraza en Chapalita, Guadalajara: desde el análisis y la identidad digital hasta el dominio y la publicación.",
      challengeLabel: "El reto",
      challenge:
        "El negocio llevaba tiempo sin página web. Quien lo buscaba en internet no encontraba su horario, su ubicación ni su carta, y su mejor gancho, la comida del día que no aparece en el menú, solo lo conocían los clientes de siempre.",
      solutionLabel: "Lo que construimos",
      solution:
        "Una página única, estática y rápida, pensada para que el visitante escriba por WhatsApp y llegue al local:",
      features: [
        "Botones de WhatsApp con el mensaje ya escrito, uno distinto por botón para saber de dónde llega cada chat.",
        'Carta, galería de la terraza, mapa y horario con aviso de "abierto ahora" calculado con la hora de Guadalajara.',
        "SEO local: metadatos, datos estructurados de restaurante con horario y sitemap, en su propio dominio crotona.mx.",
        "Logo vectorizado a partir del original, íconos, imagen para redes y guía de identidad.",
      ],
      resultLabel: "El resultado",
      result:
        "Crotona vuelve a tener su propia página web, con un camino directo de la búsqueda al WhatsApp. El proyecto se liquidó a precio normal, sin promociones, así que el código fuente es del cliente.",
      stackLabel: "Tecnologías",
      linkLabel: "Visitar crotona.mx",
      images: {
        desktop: "Página de inicio de crotona.mx en una computadora",
        mobile: "Página de inicio de crotona.mx en un celular",
      },
    },
    eclipse: {
      eyebrow: "Caso real",
      title: "Eclipse: psicología y chamanismo, de la búsqueda en Google al WhatsApp",
      intro:
        "Hicimos la página web de Eclipse, el espacio de psicología y chamanismo de Carlos en Ciudad Granja, Zapopan: desde la identidad de marca hasta el dominio y la publicación.",
      challengeLabel: "El reto",
      challenge:
        "Carlos necesitaba que quien busca psicología o terapias alternativas en Google lo encontrara y pudiera escribirle directo. Sus servicios son muy distintos entre sí, se ofrecen en persona y en línea, y había que explicarlos con calma sin perder el camino al WhatsApp.",
      solutionLabel: "Lo que construimos",
      solution:
        "Un sitio estático y rápido, con identidad propia, pensado para generar confianza y llevar al visitante a WhatsApp:",
      features: [
        "Servicios de psicología, chamanismo, Reiki y ceremonias, en modalidad presencial y en línea, con preguntas frecuentes y testimonios.",
        'La sección "Quién te acompaña" y una página sobre Carlos para conocerlo antes de escribirle.',
        "Dos videos en una ventana con marco dorado animado, y botones de WhatsApp en cada paso.",
        "SEO por página: metadatos, datos estructurados, imagen para compartir en cada página y su propio dominio eclipse-psch.com.",
        "Kit de identidad: logo, paleta dorada y azul noche, 15 íconos de servicios hechos a la medida y tipografías Prata y Manrope.",
      ],
      resultLabel: "El resultado",
      result:
        "Eclipse ya está en línea en su propio dominio, con sus servicios y sus videos en un solo lugar y un camino directo de la búsqueda al WhatsApp. Se entregó en diciembre de 2026 con 30 días de garantía.",
      stackLabel: "Tecnologías",
      linkLabel: "Visitar eclipse-psch.com",
      images: {
        desktop: "Página de inicio de eclipse-psch.com en una computadora",
        mobile: "Página de inicio de eclipse-psch.com en un celular",
      },
    },
    giftTree: {
      eyebrow: "Proyecto propio",
      title: "GiftTree: un arbolito de Navidad en 3D lleno de buenos deseos",
      intro:
        "Creamos GiftTree, una aplicación web para armar tu propio árbol de Navidad en 3D, compartirlo y recibir regalos de tus amigos que se abren hasta Navidad.",
      challengeLabel: "El reto",
      challenge:
        "Queríamos una forma distinta de mandar buenos deseos en diciembre: algo visual y divertido, que funcionara desde cualquier celular sin descargar nada ni crear una cuenta, y que guardara la sorpresa hasta el 25 de diciembre.",
      solutionLabel: "Lo que construimos",
      solution: "Una aplicación web con una escena 3D en el navegador y datos protegidos en el servidor:",
      features: [
        "Árbol en 3D personalizable: temas, escenarios, adornos y figuras para la punta, con iluminación realista.",
        "Un enlace para compartir el árbol; tus amigos dejan regalos en 3D con un mensaje y un emoji.",
        "Los regalos se abren el 25 de diciembre según la hora de cada visitante.",
        "Acceso del dueño con un código privado, sin cuentas ni contraseñas.",
        "Español e inglés, e imagen para compartir generada para cada árbol.",
      ],
      resultLabel: "El resultado",
      result:
        "GiftTree está en línea desde diciembre de 2026 en gift-tree.gcatcode.com. Es gratis: crea tu arbolito y compártelo antes de Navidad.",
      stackLabel: "Tecnologías",
      linkLabel: "Visitar gift-tree.gcatcode.com",
      images: {
        desktop: "Página de inicio de GiftTree en una computadora, con un árbol de Navidad en 3D",
        mobile: "Página de inicio de GiftTree en un celular, con un árbol de Navidad en 3D",
      },
    },
  },
  announcements: {
    giftTree: {
      message: "Nuevo: crea tu arbolito de Navidad en 3D y recibe buenos deseos que se abren el 25 de diciembre.",
      linkLabel: "Crear mi arbolito",
    },
  },
  legal: {
    updatedLabel: "Última actualización:",
    updatedDate: { terms: "28 de octubre de 2026", privacy: "29 de diciembre de 2026" },
    prevailNote:
      "Este documento también está disponible en inglés. En caso de discrepancia entre versiones, prevalece la versión en español.",
    backHome: "Volver al inicio",
    terms: {
      heading: "Términos y condiciones",
      intro:
        "Estos términos y condiciones regulan la contratación de los servicios que se ofrecen bajo la marca {brand}. Al solicitar o contratar cualquiera de nuestros servicios, aceptas estos términos.",
      sections: [
        {
          title: "Identificación del proveedor",
          blocks: [
            "Los servicios de {brand} son prestados por {name}, con sede en {location}.",
            "Correo electrónico: {email}. Teléfono y WhatsApp: {phone}.",
          ],
        },
        {
          title: "Servicios",
          blocks: [
            "{brand} ofrece los siguientes servicios:",
            [
              "Cita inicial de diagnóstico, gratuita y sin compromiso.",
              "Asesoría técnica, capacitación y soporte técnico general, incluida la orientación sobre el uso de plataformas y herramientas existentes en el mercado.",
              "Desarrollo de soluciones a la medida: sitios y plataformas web, aplicaciones móviles y sistemas de escritorio.",
              "Páginas web estáticas: sitios informativos sin backend ni base de datos.",
            ],
          ],
        },
        {
          title: "Precios",
          blocks: [
            "Todos los precios se expresan en pesos mexicanos (MXN) e incluyen el Impuesto al Valor Agregado (IVA).",
            [
              "Cita inicial: gratuita, con una duración de hasta {minutes} minutos, por videollamada o presencial en Zapopan y Guadalajara, Jalisco.",
              "Asesoría, capacitación y soporte técnico: desde ${rate} MXN por hora, IVA incluido, según el alcance descrito en la sección siguiente.",
              "Desarrollo a la medida: se cotiza por módulo, según lo descrito en la sección «Desarrollo a la medida».",
              "Páginas web estáticas: desde ${staticFrom} MXN, IVA incluido; se cotizan por actividad, según lo descrito en la sección «Páginas web estáticas».",
            ],
          ],
        },
        {
          title: "Alcance de la asesoría, capacitación y soporte técnico",
          blocks: [
            "La tarifa base de ${rate} MXN por hora, IVA incluido, aplica a sesiones de hasta {attendees} personas sobre plataformas y herramientas de uso común en el mercado, como suites de oficina, herramientas de diseño o plataformas de venta en línea.",
            "Los siguientes casos no se rigen por la tarifa base y se cotizan por escrito antes de iniciar:",
            [
              "Sesiones con más de {attendees} personas.",
              "Sistemas empresariales o especializados, o sistemas desarrollados a la medida por terceros, que requieran estudio previo de nuestra parte.",
            ],
            "La cotización indica el precio total, IVA incluido, y puede incluir el tiempo de estudio del sistema y de preparación del material. El servicio inicia únicamente cuando aceptas la cotización.",
            "Si tienes duda sobre si tu caso se cubre con la tarifa base, te lo confirmamos antes de agendar la sesión.",
          ],
        },
        {
          title: "Pago, reprogramación y cancelación de sesiones",
          blocks: [
            "Para confirmar una sesión de asesoría, capacitación o soporte técnico se paga un anticipo del {deposit} % de su costo total. El resto se paga al terminar la sesión.",
            "Cada sesión tiene una duración mínima de 1 hora y se cobra por horas completas. Del tiempo que exceda la última hora completa:",
            [
              "Hasta {graceMinutes} minutos no se cobran.",
              "Más de {graceMinutes} minutos se cobran como una hora adicional.",
            ],
            "Ese margen de {graceMinutes} minutos se reserva entre sesiones agendadas para cubrir retrasos del cliente o técnicos.",
            "Reprogramación con {noticeHours} horas o más de anticipación: sin costo, hasta {maxEarlyReschedules} veces por sesión. Si necesitas reprogramar más veces, puedes cancelar con reembolso total.",
            "Reprogramación con menos de {noticeHours} horas de anticipación:",
            [
              "El anticipo pagado se aplica a la nueva fecha.",
              "Para reprogramar, el monto pagado debe alcanzar el {lateTopUp} % del costo total de la sesión. Si ya lo alcanza, no pagas nada adicional. Este pago se descuenta del total de la sesión.",
              "Se permite hasta {maxLateReschedules} veces por sesión. Una solicitud adicional se considera cancelación con menos de {noticeHours} horas de anticipación.",
            ],
            "La nueva fecha no puede estar a más de un mes de la fecha original de la sesión. Si no aceptamos la nueva fecha, puedes elegir otra dentro de ese plazo o cancelar: sin penalización si ninguna reprogramación anterior se hizo con menos de {noticeHours} horas de anticipación; en caso contrario, se retiene el anticipo.",
            "Cancelación:",
            [
              "Con {noticeHours} horas o más de anticipación: reembolsamos el total de lo pagado.",
              "Con menos de {noticeHours} horas de anticipación: retenemos el anticipo del {deposit} % del costo total de la sesión y reembolsamos el resto de lo pagado.",
            ],
            "Si no te presentas a la sesión, tienes {noShowDays} días hábiles a partir de su fecha para reprogramarla, en las condiciones de una reprogramación con menos de {noticeHours} horas de anticipación. Si no la reprogramas en ese plazo, la sesión se cancela con la retención del anticipo.",
            "Si cancelamos o reprogramamos una sesión por causas atribuibles a nosotros, incluidas fallas técnicas de nuestra parte, puedes elegir una nueva fecha sin costo o el reembolso total. Esa reprogramación no cuenta para los límites anteriores.",
          ],
        },
        {
          title: "Sesiones presenciales",
          blocks: [
            "Las sesiones presenciales en Zapopan y Guadalajara, Jalisco, tienen la misma tarifa que las sesiones en línea. El traslado no se cobra ni cuenta como tiempo de sesión.",
            "Las sesiones presenciales en otras localidades se cotizan por escrito antes de agendarlas, con los viáticos incluidos en el precio total.",
          ],
        },
        {
          title: "Grabaciones y material de capacitación",
          blocks: [
            [
              "Puedes grabar una sesión si nos avisas antes de iniciarla. La grabación es solo para uso personal de quienes asistieron.",
              "El material que entregamos, como guías y presentaciones, es para uso interno de quienes asistieron a la sesión.",
              "No está permitido distribuir, publicar o revender las grabaciones ni el material, ni usarlos para capacitar a otras personas. Para capacitar a más personas, solicita una cotización.",
              "El material sigue siendo de nuestra autoría: al recibirlo obtienes una autorización de uso, no su propiedad.",
            ],
          ],
        },
        {
          title: "Desarrollo a la medida",
          blocks: [
            [
              "Los proyectos a la medida se organizan en módulos y se desarrollan en ciclos de {cycleWeeks} semanas ({cycleDays} días hábiles). Un módulo puede ocupar uno o varios ciclos.",
              "Al cierre de cada módulo entregamos una versión funcional: su código fuente y, si lo solicitas, su implementación en servidor.",
              "El pago es por módulo cotizado, no por horas trabajadas.",
            ],
            "Pagos:",
            [
              "Primer módulo: se inicia con un anticipo del {deposit} % y el resto se paga a más tardar en su entrega. El módulo se entrega cuando está pagado en su totalidad, y el anticipo no es reembolsable si el resto no se paga.",
              "Módulos siguientes: se pagan en su totalidad antes de iniciar su desarrollo.",
            ],
            "La planeación de los módulos futuros es una estimación y puede cambiar hasta que cada módulo se paga. El precio de un módulo queda fijo al momento de pagarlo.",
            "Cualquier módulo que aún no se haya iniciado puede cambiarse, sin importar el ciclo en el que esté planeado:",
            [
              "Un cambio se resuelve recotizando el módulo. Una vez pagado el primer módulo, recotizar cambios no tiene costo.",
              "Si un cambio afecta técnicamente a otros módulos aún no iniciados, esos módulos también se recotizan.",
              "Si un módulo recotizado ya estaba pagado, la diferencia queda como saldo a favor, que se aplica a los siguientes módulos, o como saldo pendiente, que se paga antes de iniciar ese módulo.",
              "Un módulo en desarrollo no se modifica. Los cambios que solicites sobre él se cotizan como un módulo nuevo después de su entrega.",
            ],
          ],
        },
        {
          title: "Páginas web estáticas",
          blocks: [
            "Una página web estática es un sitio informativo sin backend ni base de datos, como una landing page, una sección «Acerca de», términos y condiciones o un catálogo de productos o servicios. Esta sección aplica solo a páginas estáticas; los sistemas con frontend, backend y base de datos se rigen por la sección «Desarrollo a la medida».",
            "Precios:",
            [
              "Se cotizan por actividad (análisis, diseño, desarrollo y pruebas) con la tarifa de ${rate} MXN por hora, IVA incluido. El desarrollo incluye SEO básico y la optimización de los recursos gráficos.",
              "Cada página informativa adicional cuesta ${staticExtraPage} MXN, IVA incluido (una hora de análisis y una de desarrollo).",
              "Las promociones vigentes se rigen por la sección «Promociones».",
            ],
            "Pagos:",
            [
              "Se inicia con un anticipo del {staticDeposit} % del total.",
              "El saldo se paga antes de publicar el sitio en tu servidor.",
              "Al pagar el anticipo aceptas el desarrollo y los precios de la cotización.",
            ],
            "Entrega:",
            [
              "Debes entregarnos el material gráfico y la información del negocio que requiera el sitio en un plazo no mayor a un mes a partir del pago del anticipo. Si no lo entregas en ese plazo, el proyecto se considera abandonado y cancelado, y el anticipo no se reembolsa.",
              "Las revisiones no tienen límite mientras sean cambios mínimos: corrección de textos, posición de elementos gráficos o cambio de archivos que proporciones, como fotografías o logos. Un cambio mínimo toma hasta 30 minutos y no requiere análisis; los cambios que requieren análisis o más tiempo se cobran como soporte, a ${rate} MXN por hora, IVA incluido.",
              "El desarrollo dura como mínimo 1 semana. Puede extenderse con aviso previo y depende del tiempo que tardes en enviarnos el material solicitado.",
              "Los avances se publican en servidores de {brand} para tu revisión.",
              "Una vez liquidado el proyecto, publicamos el sitio en el servidor que elijas y te entregamos el sitio compilado.",
            ],
            "Código fuente:",
            [
              "Si pagas el proyecto sin promociones ni descuentos, el código fuente desarrollado para tu sitio es de tu propiedad al liquidarlo y te lo entregamos junto con el sitio compilado, como se indica en la sección «Propiedad del código».",
              "En los proyectos con promoción o descuento, {brand} retiene el código fuente y su propiedad, incluso si el proyecto se detiene. Pasa a ser tuyo si pagas el valor del proyecto sin descuento.",
              "Los cambios futuros cuestan ${rate} MXN por hora, IVA incluido.",
            ],
            "La pausa y la cancelación se rigen por la sección «Pausa y cancelación de proyectos», considerando la página estática como un único módulo. En los proyectos con promoción o descuento, detenerla de inmediato no incluye la entrega del código fuente.",
          ],
        },
        {
          title: "Promociones",
          blocks: [
            "Las promociones no son permanentes. Cada promoción indica en su cotización o en su anuncio a quién va dirigida, su vigencia y sus condiciones.",
            [
              "Una promoción aplica solo a las personas a quienes va dirigida su cotización y a los proyectos contratados, con el pago del anticipo, durante su vigencia.",
              "Las promociones no son combinables.",
              "En un proyecto con promoción, {brand} retiene el código fuente y su propiedad hasta que pagues el valor del proyecto sin descuento.",
              "Una promoción puede fijar sus propios precios y su propio anticipo; si no los fija, se aplican los de estos términos.",
              "La cotización muestra el valor real del proyecto y el descuento de la promoción.",
              "Al terminar la vigencia, los proyectos nuevos se cotizan con los precios de estos términos.",
              "En todo lo que la promoción no indique, se aplican estos términos.",
            ],
          ],
        },
        {
          title: "Pausa y cancelación de proyectos",
          blocks: [
            "Puedes pausar o cancelar un proyecto en cualquier momento. En ambos casos te reembolsamos en su totalidad los módulos pagados que no se hayan iniciado y cualquier saldo a favor.",
            "Si hay un módulo en desarrollo:",
            [
              "La pausa o la cancelación toman efecto al cierre de ese módulo: lo terminamos y te lo entregamos funcionando.",
              "Si solicitas por escrito detenerlo de inmediato, te entregamos su código en el estado en que se encuentre y te reembolsamos la parte proporcional a los ciclos de ese módulo que no se hayan trabajado. Si es el primer módulo y solo se pagó el anticipo, ese anticipo cubre el trabajo realizado y no se reembolsa.",
              "Un módulo entregado de esta forma no está terminado ni probado, y no cuenta con la garantía de {warrantyDays} días. No recomendamos integrarlo a tu sistema sin completarlo; si decides hacerlo, las fallas que cause en él o en los módulos anteriores no están cubiertas.",
            ],
            "Como el código de cada módulo se entrega a su cierre, conservas todo lo entregado hasta el último módulo pagado.",
            [
              "Pausa: resguardamos el proyecto en nuestros repositorios privados durante {pauseMonths} meses para que puedas reanudarlo. Si no se reanuda en ese plazo, se considera cancelado.",
              "Cancelación: conservamos una copia del código fuente durante {retentionMonths} meses a partir de la cancelación y después la eliminamos de nuestros repositorios.",
            ],
          ],
        },
        {
          title: "Propiedad del código",
          blocks: [
            [
              "El código desarrollado específicamente para tu proyecto es de tu propiedad una vez pagado el módulo que lo contiene.",
              "En las páginas web estáticas y en los proyectos con promoción, el código fuente se rige por las secciones «Páginas web estáticas» y «Promociones».",
              "Conservamos la titularidad de nuestras herramientas, plantillas, librerías y componentes previos o de uso genérico, incluidos los que desarrollemos durante tu proyecto. Podemos publicarlos bajo una licencia de código abierto o licenciarlos a terceros.",
              "El código de uso genérico no incluye tus datos, tu información confidencial ni la lógica propia de tu negocio.",
              "Recibes una autorización gratuita, permanente y no exclusiva para usar ese código genérico dentro de tu proyecto. Si requieres exclusividad sobre él, se cotiza por separado.",
              "Las librerías de código abierto de terceros se rigen por sus propias licencias.",
              "Podemos mencionar el proyecto en nuestro portafolio, como se describe en el aviso de privacidad. Puedes negarte en cualquier momento escribiendo a {email}.",
            ],
          ],
        },
        {
          title: "Servicios de terceros",
          blocks: [
            "El hosting, los dominios y los demás servicios de terceros que requiera tu proyecto, como bases de datos, correo o APIs, se contratan a tu nombre y los pagas directamente a cada proveedor. Su configuración e implementación se incluyen en la cotización del módulo correspondiente.",
          ],
        },
        {
          title: "Garantía",
          blocks: [
            "Cada módulo de desarrollo a la medida y cada página web estática cuentan con una garantía de {warrantyDays} días naturales, contados a partir de su entrega.",
            [
              "Cubre: la corrección sin costo de defectos en lo entregado.",
              "No cubre: funciones nuevas, cambios de alcance, fallas causadas por modificaciones realizadas por terceros, cambios en plataformas o servicios de terceros ni módulos entregados sin terminar a tu solicitud.",
            ],
            "La asesoría, capacitación y soporte técnico no garantizan resultados específicos, porque estos dependen de cómo apliques lo aprendido. Si una sesión no se puede impartir por una falla de nuestra parte, se reprograma sin costo, como se indica en la sección «Pago, reprogramación y cancelación de sesiones».",
            "Para hacer válida la garantía, escríbenos dentro de ese periodo por WhatsApp al {phone} o por correo a {email}, describiendo el defecto que encontraste.",
          ],
        },
        {
          title: "Modificaciones a los términos",
          blocks: [
            "Podemos actualizar estos términos en cualquier momento. La versión vigente es la publicada en este sitio, con su fecha de última actualización. Los servicios ya contratados se rigen por los términos vigentes al momento de su contratación.",
          ],
        },
        {
          title: "Contacto",
          blocks: ["Para cualquier duda sobre estos términos, escríbenos a {email} o por WhatsApp al {phone}."],
        },
        {
          title: "Legislación aplicable y jurisdicción",
          blocks: [
            "Estos términos se rigen por las leyes de los Estados Unidos Mexicanos.",
            "En materia de protección al consumidor, puedes acudir a la Procuraduría Federal del Consumidor (Profeco).",
            "Para la interpretación y el cumplimiento de estos términos, las partes se someten a los tribunales competentes de Zapopan o Guadalajara, Jalisco.",
          ],
        },
      ],
    },
    privacy: {
      heading: "Aviso de privacidad",
      intro:
        "En cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, publicada en el Diario Oficial de la Federación el 20 de marzo de 2025, te informamos cómo tratamos tus datos personales.",
      sections: [
        {
          title: "Responsable",
          blocks: [
            "{name}, quien ofrece sus servicios bajo la marca {brand}, con sede en {location}, es responsable del tratamiento de tus datos personales.",
            "Correo electrónico: {email}. Teléfono y WhatsApp: {phone}.",
          ],
        },
        {
          title: "Datos personales que recabamos",
          blocks: [
            "Recabamos los siguientes datos cuando nos contactas por WhatsApp o correo electrónico, durante una cita o durante la prestación de los servicios:",
            [
              "Nombre.",
              "Número de teléfono.",
              "Correo electrónico.",
              "Información sobre tu negocio que decidas compartirnos.",
              "Domicilio donde se realizará una sesión presencial, cuando la solicites.",
              "Datos fiscales, únicamente cuando solicites una factura.",
              "Datos bancarios, únicamente para realizar un reembolso.",
            ],
            "Tus datos bancarios son datos financieros: los solicitamos solo cuando procede un reembolso y con tu consentimiento expreso en ese momento. No los guardamos en nuestros registros; si se requiere otro reembolso, te los volvemos a solicitar. Solo se conservan en los comprobantes de la operación que exige la legislación fiscal.",
            "No recabamos datos personales sensibles.",
          ],
        },
        {
          title: "Finalidades del tratamiento",
          blocks: [
            "Usamos tus datos personales para las siguientes finalidades, necesarias para la relación que tienes con nosotros:",
            [
              "Atender tus solicitudes y responder tus mensajes.",
              "Agendar, reprogramar y cancelar citas y sesiones.",
              "Elaborar cotizaciones y prestarte los servicios contratados.",
              "Gestionar anticipos, pagos y reembolsos.",
              "Emitir facturas.",
            ],
            "Además, tenemos una finalidad secundaria, que no es necesaria para prestarte el servicio:",
            [
              "Mencionar en nuestro portafolio el proyecto que desarrollamos para ti: el nombre de tu negocio o del proyecto, su descripción y capturas de pantalla. Las capturas nunca muestran datos personales de terceros.",
            ],
            "Puedes negarte a esta finalidad en cualquier momento escribiendo a {email}. Tu negativa no afecta los servicios que te prestamos. No usamos tus datos para ninguna otra finalidad de publicidad o mercadotecnia.",
          ],
        },
        {
          title: "Datos que tratamos por cuenta de nuestros clientes",
          blocks: [
            "Cuando desarrollamos un sistema o damos soporte técnico, podemos tener acceso a datos personales que tú tratas, como los de tus clientes, y a las cuentas de los servicios contratados a tu nombre.",
            "Tratamos esos datos únicamente por tu cuenta y conforme a tus instrucciones, para prestar el servicio contratado. No los usamos para ninguna otra finalidad y los mantenemos confidenciales.",
          ],
        },
        {
          title: "Transferencias y proveedores",
          blocks: [
            "No transferimos tus datos personales a terceros, salvo cuando una ley o una autoridad competente lo exija.",
            "Nos apoyamos en proveedores de servicios tecnológicos que tratan datos por nuestra cuenta, como servicios de correo electrónico, repositorios privados de código y herramientas de Inteligencia Artificial. Solo les compartimos la información necesaria para prestar el servicio.",
            "Si nos contactas por WhatsApp, esa plataforma es operada por Meta y la información que envíes por ese medio también se rige por sus propias políticas de privacidad.",
          ],
        },
        {
          title: "Conservación de los datos",
          blocks: [
            [
              "Datos de contacto de quienes no contrataron un servicio: se eliminan después de {leadMonths} meses sin comunicación.",
              "Datos de clientes y de facturación: se conservan durante {clientYears} años, el plazo que exige la legislación fiscal, y después se eliminan.",
              "El código fuente de los proyectos se conserva según lo indicado en los términos y condiciones.",
            ],
          ],
        },
        {
          title: "Derechos ARCO y revocación del consentimiento",
          blocks: [
            "Tienes derecho a acceder a tus datos personales, rectificarlos, cancelarlos u oponerte a su tratamiento (derechos ARCO), así como a revocar el consentimiento que nos hayas otorgado.",
            "Para ejercer cualquiera de estos derechos, envía tu solicitud a {email} con la siguiente información:",
            [
              "Tu nombre y un medio para comunicarte contigo.",
              "Los documentos que acrediten tu identidad o, en su caso, la de tu representante legal.",
              "La descripción clara de los datos personales y del derecho que deseas ejercer.",
              "Cualquier otro elemento que facilite la localización de tus datos.",
            ],
            "Responderemos tu solicitud en los plazos que establece la ley.",
          ],
        },
        {
          title: "Uso de cookies y herramientas de analítica",
          blocks: [
            "Este sitio no utiliza cookies.",
            "Usamos Cloudflare Web Analytics, un servicio de Cloudflare, para saber cuántas visitas recibe el sitio y qué tan rápido carga. Cuando abres una página, tu navegador envía a Cloudflare los siguientes datos:",
            [
              "La página que visitas y el sitio desde el que llegaste.",
              "El país desde el que te conectas.",
              "El tipo de dispositivo, el navegador y el sistema operativo.",
              "Los tiempos de carga de la página.",
            ],
            "Consultamos esta información como estadísticas y no la usamos para identificarte. Según Cloudflare, el servicio no usa cookies ni crea una huella digital de los visitantes a partir de su dirección IP o de su navegador.",
            "Si no quieres que se envíen estos datos, puedes bloquear JavaScript o usar un bloqueador de contenido en tu navegador: el sitio se puede leer igual.",
          ],
        },
        {
          title: "Cambios al aviso de privacidad",
          blocks: [
            "Podemos modificar este aviso de privacidad. Publicaremos cualquier cambio en esta página, junto con su fecha de última actualización.",
          ],
        },
        {
          title: "Autoridad",
          blocks: [
            "Si consideras que tu derecho a la protección de datos personales ha sido vulnerado, puedes acudir ante la Secretaría Anticorrupción y Buen Gobierno.",
          ],
        },
      ],
    },
  },
  footer: {
    builtWith: "Hecho con 💚🎲 y Astro.",
    tagline: "Soluciones tecnológicas a tu medida.",
    legalNav: "Enlaces del sitio",
    home: "Inicio",
    cv: "CV",
    terms: "Términos y condiciones",
    privacy: "Aviso de privacidad",
    whatsapp: "WhatsApp",
    email: "Correo",
    rights: "Todos los derechos reservados.",
  },
} satisfies Dictionary;
