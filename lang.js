const translations = {
  en: {
    // Navbar
    nav_about: "About me",
    nav_experience: "Experience",
    nav_projects: "Projects",
    nav_education: "Education",
    nav_stack: "Tech stack",
    nav_contact: "Contact",

    // Títulos principales
    "about-title": "ABOUT ME",
    "projects-title": "PROJECTS",
    "education-title": "EDUCATION",
    "tech-title": "TECH STACK",
    "contact-title": "CONTACT",

    // About me
    "about-1": "I'm Santiago Borgna, a backend software engineer based in Córdoba, Argentina. I build products in Java and Spring Boot and take them from the idea to production. My main project is Sexto Hombre Fantasy, the fantasy game for Argentine basketball, which I designed, built and run on my own: it has 700+ active users across two leagues. I've also built an inventory and sales system and an e-commerce store used in production by a retail client.",
    "about-2": "I currently work as a technical and functional consultant at GiGa Global, customizing Odoo ERP with Python. Earlier this year I designed and built a multi-tenant compliance platform for an environmental consultancy, with JWT authentication and role-based access. I'm now focusing on application security.",
    "about-3": "I'm completing a B.Sc. in Software Engineering at Universidad Siglo 21 and I'm open to remote opportunities.",

    // Experience
    "experience-title": "EXPERIENCE",

    "exp0-role": "Founder & Full-Stack Developer",
    "exp0-date": "Apr 2026 – Present",
    "exp0-place": "Own product, live since Sep 2026",
    "exp0-b1": "Designed, built and operate on my own a fantasy basketball platform for the Liga Nacional and Liga Argentina, with 700+ active users, 1,000+ squads and 50+ public and private tournaments.",
    "exp0-b2": "Automated the game with a scraper and scheduled jobs that import stats, fixtures and prices from the official league site and score each round; 17 rounds run over 3 months.",
    "exp0-b3": "Implemented OAuth2 sign-in with JWT, rate limiting, caching and Mercado Pago payments for premium subscriptions (10+ paying users).",
    "exp0-b4": "Deployed the Spring Boot API with Docker on Railway and the React PWA on Vercel; I handle releases, monitoring and support.",

    "exp1-role": "Technical and Functional Consultant",
    "exp1-date": "May 2026 – Present",
    "exp1-place": "Córdoba, Argentina",
    "exp1-b1": "Translate client business processes into technical requirements for Odoo ERP implementations.",
    "exp1-b2": "Build and extend custom Odoo functionality for client operational, sales and accounting workflows.",
    "exp1-b3": "Diagnose and fix defects and configuration issues to keep client systems stable.",
    "exp1-b4": "Coordinate updates, data migrations and releases from staging to production.",

    "exp2-role": "Software Developer (Professional Internship)",
    "exp2-date": "Mar 2026 – Jun 2026",
    "exp2-place": "Environmental consultancy, Córdoba",
    "exp2-b1": "Designed and built a multi-tenant compliance tracking platform that replaces an Excel-based process: each client and the admin see their compliance status and the next tasks required by provincial regulations.",
    "exp2-b2": "Implemented a REST API in Spring Boot with JWT authentication and role-based access, keeping each client's data isolated.",
    "exp2-b3": "Managed the database with versioned Flyway migrations and containerized the application with Docker.",
    "exp2-b4": "Delivered a working demo with a React frontend; production rollout is pending on the client's side.",

    "exp3-role": "Freelance Software Engineer",
    "exp3-date": "Jan 2024 – Feb 2026",
    "exp3-place": "Retail, Córdoba",
    "exp3-b1": "Built and maintained a multi-branch inventory and sales system in production, with real-time stock synchronization, multiple payment methods, customer accounts and reporting.",
    "exp3-b2": "Built the store's e-commerce website on a Spring Boot REST API (catalog, cart, stock control, MySQL backend), live in production.",
    "exp3-b3": "Handled the full cycle with the client: requirements, relational database design, development, deployment and user training.",

    // Projects
    "shf-badge": "Main project",
    "shf-title": "Sexto Hombre Fantasy - Fantasy basketball platform",
    "shf-desc": "The fantasy game for Argentine basketball. Users build squads with real players from the Liga Nacional and Liga Argentina, score points from every real game and compete in public and private tournaments. I designed, built and operate it on my own, from the idea to production.",
    "shf-stat1": "active users",
    "shf-stat2-val": "1,000+",
    "shf-stat2": "squads created",
    "shf-stat3": "tournaments running",
    "shf-stat4": "rounds run in 2 leagues",
    "shf-b1": "Scraper and scheduled jobs that pull stats, fixtures and prices from the official league site, then close and score each round automatically.",
    "shf-b2": "Scoring engine, transfer market with budget rules, live drafts and head-to-head private leagues.",
    "shf-b3": "Google and Microsoft sign-in (OAuth2) with JWT and token revocation, plus per-endpoint rate limiting.",
    "shf-b4": "Premium subscriptions through Mercado Pago with webhook confirmation, and 10+ paying users.",
    "shf-b5": "Installable PWA with web push notifications and shareable images generated on canvas.",
    "shf-status": "In production",
    "shf-visit": "Visit site",
    "shf-code-back": "Backend code",
    "shf-code-front": "Frontend code",

    "project1-title": "BIO HUB - Compliance tracking platform",
    "project1-desc": "Multi-tenant web platform for an environmental consultancy in Córdoba, replacing an Excel-based process. Each client and the admin see their compliance status and the next tasks required by provincial regulations. REST API with JWT authentication, role-based access and per-client data isolation. Built during my professional internship; the consultancy has the demo and has not yet moved it to production.",
    "project1-status": "Demo delivered",

    "project2-title": "El Arca Home - E-commerce",
    "project2-desc": "Online store for a home goods retailer: product catalog, cart, stock control and an admin backend on a Spring Boot REST API with a MySQL database. Live in production.",
    "project2-status": "In production",
    "project2-visit": "Visit store",
    "project2-code": "View code",

    "project3-title": "El Arca Home - Inventory system",
    "project3-desc": "Desktop application for managing inventory and daily sales across multiple branches: real-time stock synchronization, multiple payment methods, customer account tracking and reporting. In daily use by the client.",
    "project3-status": "In production",
    "project3-code": "View code",

    // Education
    "edu1-title": "B.Sc. in Software Engineering",
    "edu1-school": "Universidad Siglo 21",
    "edu1-year": "2023 – Present",
    "edu1-detail": "4th year · Intermediate degree earned: Analista en Software",

    "edu2-title": "Diploma in Java Programming",
    "edu2-school": "Universidad Tecnológica Nacional (UTN)",

    "edu3-title": "Languages",
    "edu3-line": "English Upper-Intermediate / Advanced · Spanish Native",

    // Tech stack
    "stack-languages": "Languages",
    "stack-backend": "Backend",
    "stack-frontend": "Frontend",
    "stack-databases": "Databases",
    "stack-tools": "Tools & practices",

    // Contact
    "contact-subtitle": "Get in touch",
    "contact-email-label": "Email:",
    "cv-en": "Download CV (EN)",
    "cv-es": "Download CV (ES)",
  },

  es: {
    // Navbar
    nav_about: "Sobre mí",
    nav_experience: "Experiencia",
    nav_projects: "Proyectos",
    nav_education: "Educación",
    nav_stack: "Tecnologías",
    nav_contact: "Contacto",

    // Títulos principales
    "about-title": "SOBRE MÍ",
    "projects-title": "PROYECTOS",
    "education-title": "EDUCACIÓN",
    "tech-title": "TECNOLOGÍAS",
    "contact-title": "CONTACTO",

    // About me
    "about-1": "Soy Santiago Borgna, desarrollador backend de Córdoba, Argentina. Construyo productos en Java y Spring Boot y los llevo desde la idea hasta producción. Mi proyecto principal es Sexto Hombre Fantasy, el fantasy del básquet argentino, que diseñé, desarrollé y opero yo solo: tiene más de 700 usuarios activos en dos ligas. También desarrollé un sistema de inventario y ventas y una tienda online que un cliente del rubro retail usa en producción.",
    "about-2": "Actualmente trabajo como consultor técnico y funcional en GiGa Global, personalizando el ERP Odoo con Python. A comienzos de este año diseñé y desarrollé una plataforma multi-tenant de cumplimiento normativo para una consultora ambiental, con autenticación JWT y control de acceso por roles. Hoy me estoy enfocando en la seguridad de aplicaciones.",
    "about-3": "Curso la Ingeniería en Software en la Universidad Siglo 21 y estoy abierto a oportunidades remotas.",

    // Experience
    "experience-title": "EXPERIENCIA",

    "exp0-role": "Fundador y desarrollador full-stack",
    "exp0-date": "Abr 2026 – Actualidad",
    "exp0-place": "Producto propio, en producción desde sep 2026",
    "exp0-b1": "Diseñé, desarrollé y opero yo solo una plataforma de fantasy de básquet para la Liga Nacional y la Liga Argentina, con más de 700 usuarios activos, más de 1.000 planteles y más de 50 torneos públicos y privados.",
    "exp0-b2": "Automaticé el juego con un scraper y tareas programadas que importan estadísticas, fixture y precios desde el sitio oficial de la liga y puntúan cada jornada; 17 jornadas jugadas en 3 meses.",
    "exp0-b3": "Implementé login con OAuth2 y JWT, rate limiting, caché y pagos con Mercado Pago para la suscripción premium (más de 10 usuarios pagos).",
    "exp0-b4": "Desplegué la API Spring Boot con Docker en Railway y la PWA en React en Vercel; me encargo de los releases, el monitoreo y el soporte.",

    "exp1-role": "Consultor técnico y funcional",
    "exp1-date": "May 2026 – Actualidad",
    "exp1-place": "Córdoba, Argentina",
    "exp1-b1": "Traduzco procesos de negocio de los clientes en requerimientos técnicos para implementaciones del ERP Odoo.",
    "exp1-b2": "Desarrollo y extiendo funcionalidades a medida en Odoo para flujos operativos, comerciales y contables.",
    "exp1-b3": "Diagnostico y corrijo errores y problemas de configuración para mantener estables los sistemas de los clientes.",
    "exp1-b4": "Coordino actualizaciones, migraciones de datos y pasos a producción desde entornos de prueba.",

    "exp2-role": "Desarrollador de software (práctica profesional)",
    "exp2-date": "Mar 2026 – Jun 2026",
    "exp2-place": "Consultora ambiental, Córdoba",
    "exp2-b1": "Diseñé y desarrollé una plataforma multi-tenant de seguimiento de cumplimiento normativo que reemplaza un proceso en Excel: cada cliente y el administrador ven su estado de cumplimiento y las próximas tareas exigidas por la normativa provincial.",
    "exp2-b2": "Implementé una API REST en Spring Boot con autenticación JWT y control de acceso por roles, manteniendo aislados los datos de cada cliente.",
    "exp2-b3": "Gestioné la base de datos con migraciones versionadas en Flyway y empaqueté la aplicación con Docker.",
    "exp2-b4": "Entregué una demo funcional con frontend en React; el pase a producción está pendiente del lado de la consultora.",

    "exp3-role": "Ingeniero de software freelance",
    "exp3-date": "Ene 2024 – Feb 2026",
    "exp3-place": "Retail, Córdoba",
    "exp3-b1": "Desarrollé y mantuve un sistema de inventario y ventas multi-sucursal en producción, con sincronización de stock en tiempo real, múltiples medios de pago, cuentas corrientes de clientes y reportes.",
    "exp3-b2": "Desarrollé el sitio de e-commerce de la tienda sobre una API REST en Spring Boot (catálogo, carrito, control de stock, base MySQL), en producción.",
    "exp3-b3": "Cubrí el ciclo completo con el cliente: relevamiento, diseño de base de datos relacional, desarrollo, despliegue y capacitación de usuarios.",

    // Projects
    "shf-badge": "Proyecto principal",
    "shf-title": "Sexto Hombre Fantasy - Plataforma de fantasy de básquet",
    "shf-desc": "El fantasy del básquet argentino. Los usuarios arman su plantel con jugadores reales de la Liga Nacional y la Liga Argentina, suman puntos con cada partido real y compiten en torneos públicos y privados. Lo diseñé, desarrollé y opero yo solo, desde la idea hasta producción.",
    "shf-stat1": "usuarios activos",
    "shf-stat2-val": "1.000+",
    "shf-stat2": "planteles creados",
    "shf-stat3": "torneos en juego",
    "shf-stat4": "jornadas jugadas en 2 ligas",
    "shf-b1": "Scraper y tareas programadas que traen estadísticas, fixture y precios del sitio oficial de la liga, y cierran y puntúan cada jornada de forma automática.",
    "shf-b2": "Motor de puntuación, mercado de pases con reglas de presupuesto, drafts en vivo y ligas privadas mano a mano.",
    "shf-b3": "Login con Google y Microsoft (OAuth2), JWT con revocación de tokens y rate limiting por endpoint.",
    "shf-b4": "Suscripción premium con Mercado Pago y confirmación por webhooks; más de 10 usuarios pagos.",
    "shf-b5": "PWA instalable con notificaciones push e imágenes para compartir generadas con canvas.",
    "shf-status": "En producción",
    "shf-visit": "Visitar sitio",
    "shf-code-back": "Código backend",
    "shf-code-front": "Código frontend",

    "project1-title": "BIO HUB - Plataforma de seguimiento de cumplimiento",
    "project1-desc": "Plataforma web multi-tenant para una consultora ambiental de Córdoba que reemplaza un proceso en Excel. Cada cliente y el administrador ven su estado de cumplimiento y las próximas tareas exigidas por la normativa provincial. API REST con autenticación JWT, control de acceso por roles y aislamiento de datos por cliente. Desarrollada en mi práctica profesional; la consultora tiene la demo y todavía no la pasó a producción.",
    "project1-status": "Demo entregada",

    "project2-title": "El Arca Home - Tienda online",
    "project2-desc": "Tienda online para un comercio de artículos para el hogar: catálogo de productos, carrito, control de stock y backend administrativo sobre una API REST en Spring Boot con base MySQL. En producción.",
    "project2-status": "En producción",
    "project2-visit": "Visitar tienda",
    "project2-code": "Ver código",

    "project3-title": "El Arca Home - Sistema de inventario",
    "project3-desc": "Aplicación de escritorio para gestionar inventario y ventas diarias en múltiples sucursales: sincronización de stock en tiempo real, múltiples medios de pago, cuentas corrientes de clientes y reportes. En uso diario por el cliente.",
    "project3-status": "En producción",
    "project3-code": "Ver código",

    // Education
    "edu1-title": "Ingeniería en Software",
    "edu1-school": "Universidad Siglo 21",
    "edu1-year": "2023 – Actualidad",
    "edu1-detail": "4.º año · Título intermedio obtenido: Analista en Software",

    "edu2-title": "Diplomado en Programación Java",
    "edu2-school": "Universidad Tecnológica Nacional (UTN)",

    "edu3-title": "Idiomas",
    "edu3-line": "Inglés Intermedio alto / Avanzado · Español nativo",

    // Tech stack
    "stack-languages": "Lenguajes",
    "stack-backend": "Backend",
    "stack-frontend": "Frontend",
    "stack-databases": "Bases de datos",
    "stack-tools": "Herramientas y prácticas",

    // Contact
    "contact-subtitle": "Ponte en contacto",
    "contact-email-label": "Correo:",
    "cv-en": "Descargar CV (EN)",
    "cv-es": "Descargar CV (ES)",
  }
};

function setLanguage(lang) {
  if (!translations[lang]) lang = "en";

  try {
    // Helper seguro
    function safeSet(id, value) {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
      const mEl = document.getElementById("m" + id);
      if (mEl) mEl.textContent = value;
    }

    // Logo
    const logoImg = document.getElementById("logo-desktop");
    if (lang === "en") {
        logoImg.src = "Images/logo-en.jpg";
    } else if (lang === "es") {
        logoImg.src = "Images/logo-es.jpg";
    }

    // Cada texto del diccionario se aplica al elemento cuyo id coincide con la clave
    // (y a su copia del menú mobile, con id prefijado con "m")
    for (const key in translations[lang]) {
      const val = translations[lang][key];
      if (typeof val === "string") {
        safeSet(key, val);
      }
    }

    document.documentElement.lang = lang;

    // Guardar elección en localStorage (puede fallar en modo privado)
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}

  } catch (err) {
    console.error("Error cambiando idioma:", err);
  }
}

// Inicializar con el idioma guardado
document.addEventListener("DOMContentLoaded", () => {
  let savedLang = "en";
  try {
    savedLang = localStorage.getItem("lang") || "en";
  } catch (e) {}
  setLanguage(savedLang);
});

