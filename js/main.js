/* ============================================================
   Carlos Camacho — Portfolio / CV
   i18n (ES/EN), image reveal, tabs, metrics, zoom, mobile nav
   ============================================================ */

const translations = {
  "dev.chispa.title": { es: "Chispa · Cotizador para Electroriente", en: "Chispa · Quoting tool for Electroriente" },
  "dev.chispa.desc": { es: "Aplicación conectada a Odoo para armar cotizaciones de material eléctrico: el asesor pega la lista o sube un Excel, PDF, Word o foto, Chispa busca los productos y deja el borrador listo para revisar. También crea clientes a partir del RUT y muestra qué falta por cerrar.", en: "An app connected to Odoo for building electrical supply quotes: the sales rep pastes the list or uploads an Excel, PDF, Word or photo, Chispa finds the products and leaves a draft ready to review. It also creates clients from their tax ID document and shows what is still open." },
  "dev.chispa.t1": { es: "Conectado a Odoo", en: "Connected to Odoo" },
  "dev.chispa.t2": { es: "Lee Excel, PDF, Word y fotos", en: "Reads Excel, PDF, Word and photos" },
  "dev.chispa.t3": { es: "Estadísticas de cierre", en: "Closing statistics" },
  "dev.chispa.note": { es: "Los datos de clientes, los valores y el nombre del asesor están ocultos", en: "Client data, amounts and the sales rep name are hidden" },
  "dev.elec.title": { es: "Rediseño web · Electroriente", en: "Website redesign · Electroriente" },
  "dev.elec.desc": { es: "Rediseñé desde cero el sitio web de Electroriente, empresa de material eléctrico y automatización en Bucaramanga. El sitio reúne catálogo en línea, cotización de proyectos y atención por WhatsApp.", en: "I redesigned from scratch the website of Electroriente, an electrical supplies and automation company in Bucaramanga. The site brings together an online catalog, project quotes and WhatsApp support." },
  "dev.elec.t1": { es: "Rediseño desde cero", en: "Redesign from scratch" },
  "dev.elec.t2": { es: "Tienda en línea", en: "Online store" },
  "how.s1.name": { es: "Investigación", en: "Research" },
  "how.s1.l1": { es: "Estudio de mercado", en: "Market research" },
  "how.s1.l2": { es: "Análisis de competencia", en: "Competitive analysis" },
  "how.s1.l3": { es: "Ángulo y mensaje de la campaña", en: "Campaign angle and message" },
  "how.s1.what": { es: "Antes de invertir, entiendo el mercado y qué está haciendo la competencia.", en: "Before investing, I understand the market and what competitors are doing." },
  "how.proof": { es: "En la práctica", en: "In practice" },
  "how.s1.proof": { es: "En Mafe Velásquez Estética moví el enfoque de Instagram: de tratamientos faciales a maquillaje y peinado de eventos.", en: "At Mafe Velásquez Estética I shifted the Instagram focus from facial treatments to event makeup and hairstyling." },
  "how.s2.name": { es: "Contenido", en: "Content" },
  "how.s2.l1": { es: "Creativos y copy persuasivo", en: "Creatives and persuasive copy" },
  "how.s2.l2": { es: "Plan de perfil: bio, destacadas y grid", en: "Profile plan: bio, highlights and grid" },
  "how.s2.l3": { es: "Mensajes de cierre por WhatsApp", en: "WhatsApp closing messages" },
  "how.s2.what": { es: "Convierto el ángulo en piezas y textos pensados para que la persona escriba.", en: "I turn the angle into creatives and copy designed to get people to message." },
  "how.s2.proof": { es: "Plantillas de copy, recordatorios de citas y mensajes de cierre con tono cálido y sentido de urgencia.", en: "Copy templates, appointment reminders and closing messages with a warm, urgent tone." },
  "how.s3.name": { es: "Pauta", en: "Paid media" },
  "how.s3.l1": { es: "Meta Ads y TikTok Ads", en: "Meta Ads and TikTok Ads" },
  "how.s3.l2": { es: "Presupuestos CBO y ABO", en: "CBO and ABO budgets" },
  "how.s3.l3": { es: "Optimización de CPA y ROAS", en: "CPA and ROAS optimization" },
  "how.s3.what": { es: "Lanzo, leo los datos y ajusto según cómo responde cada conjunto de anuncios.", en: "I launch, read the data and adjust based on how each ad set responds." },
  "how.s3.proof": { es: "Una campaña de Mafe Velásquez generó 182 conversaciones a $1.242 COP cada una.", en: "One Mafe Velásquez campaign generated 182 conversations at $1,242 COP each." },
  "how.s4.name": { es: "Automatización", en: "Automation" },
  "how.s4.l1": { es: "Agenda, caja y clientes en un solo lugar", en: "Calendar, cash and clients in one place" },
  "how.s4.l2": { es: "Recordatorios por WhatsApp", en: "WhatsApp reminders" },
  "how.s4.l3": { es: "Paneles y reportes con APIs", en: "Dashboards and reports via APIs" },
  "how.s4.what": { es: "Lo repetitivo lo convierto en software, para que el negocio no dependa de la memoria.", en: "I turn repetitive work into software, so the business does not depend on memory." },
  "how.s4.proof": { es: "El sistema de gestión de Mafe Velásquez reemplazó hojas de cálculo y mensajes manuales.", en: "The Mafe Velásquez management system replaced spreadsheets and manual messages." },
  "how.note": { es: "Cuatro pasos, cada uno con un ejemplo real", en: "Four steps, each with a real example" },
  "how.title": { es: "Cómo trabajo", en: "How I work" },
  "case.h1": { es: "El reto", en: "The challenge" },
  "case.p1": { es: "Mafe Velásquez Estética, maquillaje y peinado a domicilio, venía de meses justos de ingresos.", en: "Mafe Velásquez Estética, a mobile makeup and hairstyling business, had been through months of tight income." },
  "case.h2": { es: "Lo que hice", en: "What I did" },
  "case.p2": { es: "Campañas en Meta Ads hacia WhatsApp, nuevo enfoque de Instagram en eventos y mensajes de cierre y recordatorio.", en: "Meta Ads campaigns driving to WhatsApp, a new event-focused Instagram strategy, and closing and reminder messages." },
  "case.h3": { es: "El resultado", en: "The result" },
  "case.p3": { es: "182 conversaciones iniciadas con $225.998 COP, a $1.242 cada una. En palabras de la clienta: «fue un antes y un después para mi negocio».", en: "182 conversations started with $225,998 COP, at $1,242 each. In the client’s words: “a before-and-after for my business”." },
  "explain.spend": { es: "Lo que Meta cobró por mostrar los anuncios de esta campaña.", en: "What Meta charged to show this campaign's ads." },
  "explain.results": { es: "Conversaciones por mensaje que se iniciaron, el objetivo de la campaña.", en: "Messaging conversations started, the goal of the campaign." },
  "explain.cpr": { es: "Cuánto costó cada conversación: inversión dividida entre resultados.", en: "What each conversation cost: spend divided by results." },
  "explain.msg": { es: "El porcentaje que Meta reporta en la columna «% de Mensajes» de la captura.", en: "The percentage Meta reports in the “% of Messages” column of the screenshot." },
  "explain.clicks": { es: "Personas distintas que hicieron clic en el enlace del anuncio.", en: "Distinct people who clicked the ad link." },
  "explain.hint": { es: "Toca una métrica para ver qué significa.", en: "Tap a metric to see what it means." },
  "faq.q1": { es: "¿Cuánto cuesta?", en: "How much does it cost?" },
  "faq.a1": { es: "Depende de lo que necesites: no es lo mismo una campaña que un sistema a medida. Cuéntame por WhatsApp qué vendes y qué quieres lograr, y te paso la cotización.", en: "It depends on what you need: a campaign is not the same as a custom system. Tell me on WhatsApp what you sell and what you want to achieve, and I'll send you a quote." },
  "faq.q2": { es: "¿Qué necesitas de mí para empezar?", en: "What do you need from me to start?" },
  "faq.a2": { es: "Saber qué vendes, en qué ciudad y qué has probado. Con eso reviso tu mercado y tu competencia antes de proponerte algo.", en: "What you sell, where, and what you've tried. With that I review your market and competitors before proposing anything." },
  "faq.q3": { es: "¿Me aseguras ventas?", en: "Do you guarantee sales?" },
  "faq.a3": { es: "No. Ningún anuncio lo puede asegurar. Lo que hago es investigar antes de invertir, medir cada campaña y ajustarla según los datos.", en: "No. No ad can guarantee that. What I do is research before spending, measure every campaign and adjust it based on the data." },
  "faq.q4": { es: "¿En qué plataformas haces pauta?", en: "Which ad platforms do you use?" },
  "faq.a4": { es: "Meta Ads (Facebook e Instagram) y TikTok Ads.", en: "Meta Ads (Facebook and Instagram) and TikTok Ads." },
  "faq.q5": { es: "¿Trabajas remoto o presencial?", en: "Do you work remotely or on-site?" },
  "faq.a5": { es: "Ambos. Estoy en Floridablanca / Bucaramanga, Colombia, y también trabajo remoto.", en: "Both. I'm based in Floridablanca / Bucaramanga, Colombia, and also work remotely." },
  "faq.title": { es: "Preguntas frecuentes", en: "Frequently asked questions" },
  "nav.method": { es: "Método", en: "Method" },
  "nav.projects": { es: "Proyectos", en: "Projects" },
  "nav.results": { es: "Resultados", en: "Results" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "hero.title": { es: "Anuncios que llevan clientes a tu WhatsApp y herramientas para <em>atenderlos bien</em>", en: "Ads that bring customers to your WhatsApp, and tools to <em>serve them well</em>" },
  "hero.sub": { es: "Soy Carlos Camacho. Estudio tu mercado, creo el contenido, pauto en Meta y TikTok Ads y automatizo el seguimiento para que responder y cerrar sea más fácil.", en: "I'm Carlos Camacho. I study your market, create the content, run Meta and TikTok Ads and automate follow-up so replying and closing gets easier." },
  "hero.ctaContact": { es: "Cotizar por WhatsApp", en: "Get a quote on WhatsApp" },
  "hero.available": { es: "Recibiendo clientes", en: "Taking new clients" },
  "hero.availableSub": { es: "· remoto o presencial", en: "· remote or on-site" },
  "hero.location": { es: "Floridablanca / Bucaramanga, Colombia", en: "Floridablanca / Bucaramanga, Colombia" },
  "stats.results": { es: "Conversaciones iniciadas en 2 campañas", en: "Conversations started across 2 campaigns" },
  "stats.apps": { es: "Herramientas y automatizaciones creadas con IA", en: "Tools and automations built with AI" },
  "about.title": { es: "Quién te va a atender", en: "Who you'll work with" },
  "about.p1": { es: "Soy <strong>Carlos Camacho</strong>. Trabajo la pauta en Meta y TikTok, y antes de invertir reviso tu mercado y tu competencia para que el mensaje conecte con lo que tu negocio necesita.", en: "I'm <strong>Carlos Camacho</strong>. I run Meta and TikTok ads, and before spending anything I review your market and competitors so the message fits what your business needs." },
  "about.p2": { es: "También <strong>construyo mis propias herramientas</strong> con inteligencia artificial: sistemas de gestión, paneles y automatizaciones que agilizan la atención y el seguimiento a tus clientes.", en: "I also <strong>build my own tools</strong> with AI: management systems, dashboards and automations that speed up customer service and follow-up." },
  "about.p3": { es: "Atiendo negocios en Bucaramanga, Floridablanca y en remoto.", en: "I work with businesses in Bucaramanga, Floridablanca and remotely." },
  "exp.title": { es: "Trayectoria", en: "Track record" },
  "exp.job1.date": { es: "May. 2025 – Ene. 2026", en: "May 2025 – Jan 2026" },
  "exp.job1.role": { es: "Especialista en Pauta Digital (Trafficker)", en: "Digital Advertising Specialist (Media Buyer)" },
  "exp.job1.company": { es: "Mafe Velásquez Estética", en: "Mafe Velásquez Estética" },
  "exp.job1.b1": { es: "Diseñé y optimicé campañas en Meta Ads (Facebook e Instagram) orientadas a WhatsApp para un negocio de maquillaje y peinado a domicilio, ajustando presupuesto CBO y reiniciando la fase de aprendizaje según el comportamiento de cada conjunto de anuncios.", en: "Designed and optimized Meta Ads campaigns (Facebook and Instagram) driving WhatsApp conversations for a mobile makeup and hairstyling business, adjusting CBO budget and resetting the learning phase based on each ad set's behavior." },
  "exp.job1.b2": { es: "Reposicioné la estrategia de Instagram, moviendo el enfoque de tratamientos faciales hacia maquillaje y peinado de eventos, con plan de bio, historias destacadas, patrón de grid y plantillas de copy.", en: "Repositioned the Instagram strategy, shifting focus from facial treatments to event makeup and hairstyling, with a bio plan, story highlights, grid pattern and copy templates." },
  "exp.job1.b3": { es: "Redacté mensajes de cierre de venta y recordatorios de citas por WhatsApp con tono cálido y enfoque de urgencia, mejorando la tasa de respuesta y el agendamiento.", en: "Wrote closing messages and WhatsApp appointment reminders with a warm, urgency-driven tone, improving response rate and bookings." },
  "exp.job1.b4": { es: "Resolví la configuración de publicación cruzada entre Instagram y Facebook a través del Centro de Cuentas de Meta, eliminando errores de sincronización de campañas.", en: "Fixed cross-posting configuration between Instagram and Facebook through Meta's Accounts Center, eliminating campaign sync errors." },
  "exp.job2.date": { es: "Ene. 2025", en: "Jan 2025" },
  "exp.job2.role": { es: "Media Buyer &amp; Gestor de E-commerce", en: "Media Buyer &amp; E-commerce Manager" },
  "exp.job2.company": { es: "House&amp;Buy", en: "House&amp;Buy" },
  "exp.job2.b1": { es: "Construí el ecosistema de venta en Shopify, desde landing page hasta checkout, integrando tráfico pago y seguimiento de conversiones.", en: "Built the Shopify sales ecosystem, from landing page to checkout, integrating paid traffic and conversion tracking." },
  "exp.job2.b2": { es: "Gestioné la inversión publicitaria y optimicé el retorno de inversión (ROI) ajustando públicos, presupuestos y creativos.", en: "Managed ad spend and optimized ROI by adjusting audiences, budgets and creatives." },
  "exp.job3.date": { es: "Jul. 2023 – Ene. 2024", en: "Jul 2023 – Jan 2024" },
  "exp.job3.role": { es: "Ejecutivo de Ventas (Closer)", en: "Sales Executive (Closer)" },
  "exp.job3.company": { es: "Grafikar SAS", en: "Grafikar SAS" },
  "exp.job3.b1": { es: "Cerré ventas de alto impacto gestionando objeciones y seguimiento estructurado a prospectos.", en: "Closed high-impact sales by handling objections and structured prospect follow-up." },
  "exp.job3.b2": { es: "Optimicé el último tramo del embudo de conversión, elevando la tasa de cierre sobre los leads calificados.", en: "Optimized the final stage of the conversion funnel, raising the closing rate on qualified leads." },
  "dev.title": { es: "Proyectos", en: "Projects" },
  "dev.note": { es: "Sitios y herramientas para negocios reales: toca una imagen para verla en grande o visita el sitio", en: "Sites and tools for real businesses: tap an image to enlarge it or visit the site" },
  "dev.p1.title": { es: "Sistema de gestión · Mafe Velásquez Estética", en: "Management system · Mafe Velásquez Estética" },
  "dev.p1.desc": { es: "Panel de administración a medida para un negocio de maquillaje y peinado a domicilio: agenda de citas, control de caja, gestión de clientes y recordatorios automáticos por WhatsApp. Reemplazó hojas de cálculo y mensajes manuales por un flujo centralizado.", en: "Custom admin panel for a mobile makeup and hairstyling business: appointment calendar, cash control, client management and automatic WhatsApp reminders. Replaced spreadsheets and manual messages with one centralized flow." },
  "dev.p1.t1": { es: "Automatización WhatsApp", en: "WhatsApp automation" },
  "dev.p1.t2": { es: "Agenda &amp; CRM", en: "Booking &amp; CRM" },
  "dev.p1.t3": { es: "Control de caja", en: "Cash control" },
  "dev.pweb.title": { es: "Catálogo web · Mafe Velásquez Estética", en: "Web catalog · Mafe Velásquez Estética" },
  "dev.pweb.desc": { es: "Sitio público de catálogo y reservas, mobile-first: categorías interactivas (novias, quinceañeras, social día/noche) con galerías de fotos y video, servicios, zona de cobertura, preguntas frecuentes y un botón fijo de reserva por WhatsApp.", en: "Public catalog and booking site, mobile-first: interactive categories (bridal, quinceañeras, day/night social) with photo and video galleries, services, coverage area, FAQ, and a persistent WhatsApp booking button." },
  "dev.pweb.link": { es: "Ver sitio en vivo ↗", en: "View live site ↗" },
  "dev.p3.title": { es: "Finanzas · Libro Mayor", en: "Finance · Ledger" },
  "dev.p3.desc": { es: "Aplicación de finanzas personales que sincroniza automáticamente transacciones de tarjetas y cuentas bancarias directamente desde el correo del usuario, categoriza gastos y presenta el balance mensual en un dashboard claro.", en: "Personal finance app that automatically syncs card and bank account transactions straight from the user's email, categorizes spending, and presents the monthly balance in a clear dashboard." },
  "results.title": { es: "Resultados de campañas", en: "Campaign results" },
  "results.note": { es: "Cifras de Meta Ads Manager en pesos colombianos: abre la captura original o toca una cifra para saber qué significa", en: "Meta Ads Manager figures in Colombian pesos: open the original screenshot or tap a figure to see what it means" },
  "results.spend": { es: "Invertido", en: "Spent" },
  "results.results": { es: "Resultados", en: "Results" },
  "results.cpr": { es: "Costo/resultado", en: "Cost/result" },
  "results.msg": { es: "Tasa de mensajes", en: "Message rate" },
  "results.clicks": { es: "Clics únicos", en: "Unique clicks" },
  "testi.kicker": { es: "Lo que dicen mis clientes", en: "What my clients say" },
  "testi.t1.quote": { es: "La verdad fue un antes y un después para mi negocio. Venía de meses justos de ingresos, y fue un salto del cielo a la tierra gracias a ti.", en: "It really was a before-and-after for my business. I was barely getting by, and it felt like a leap from the ground to the sky thanks to you." },
  "testi.t2.quote": { es: "Me impresionó tu trabajo, la verdad nunca pensé que me fuera a ir bien también. Me arrepiento de no habértelo dicho antes, ¡muchas gracias!", en: "Your work impressed me — honestly, I never thought it would go well for me too. I regret not telling you sooner, thank you so much!" },
  "testi.t2.role": { es: "Colorista independiente", en: "Independent hair colorist" },
  "testi.t3.quote": { es: "Me ayudaste mucho con la gestión de mi tienda y a cuadrar el píxel. Te lo agradezco mucho, tanto como con las automatizaciones que me creaste — me ahorraste mucho trabajo. ¡Mil gracias, Carlos!", en: "You helped me a lot with managing my store and setting up the pixel correctly. I really appreciate it, along with the automations you built for me — you saved me a lot of work. Thank you so much, Carlos!" },
  "testi.t3.role": { es: "E-commerce", en: "E-commerce" },
  "collab.kicker": { es: "Marca, mensajes y contenido", en: "Brand, messaging and content" },
  "collab.title": { es: "Otras colaboraciones", en: "Other collaborations" },
  "collab.c1": { es: "Desarrollo de identidad de marca, naming de producto y estrategia de redes para una marca de accesorios artesanales, incluyendo hoja de ruta de lanzamiento en siete etapas.", en: "Brand identity development, product naming and social strategy for a handmade accessories brand, including a seven-stage launch roadmap." },
  "collab.c2": { es: "Apoyo a Arte Capilar, una colorista independiente, en mensajes de marketing y captación de clientas por WhatsApp.", en: "Supported Arte Capilar, an independent hair colorist, with marketing messaging and client acquisition over WhatsApp." },
  "collab.c3": { es: "Creación de contenido UGC (User Generated Content) para colaboraciones de marca, gestionando entregas y comunicación de forma remota.", en: "Created UGC (User Generated Content) for brand collaborations, managing deliverables and communication remotely." },
  "edu.title": { es: "Formación", en: "Training" },
  "edu.e1n": { es: "Certificado Oficial Meta Ads", en: "Official Meta Ads Certificate" },
  "edu.e2n": { es: "Creación de Landing Pages en Shopify y fundamentos de Meta Ads", en: "Shopify Landing Page Creation & Meta Ads Fundamentals" },
  "edu.e2o": { es: "Comunidad Iván Caicedo", en: "Iván Caicedo Community" },
  "contact.title": { es: "Cuéntame qué vendes y qué te está frenando", en: "Tell me what you sell and what's holding you back" },
  "contact.whatsapp": { es: "Cotizar por WhatsApp", en: "Get a quote on WhatsApp" },
  "contact.email": { es: "Enviar un correo", en: "Send an email" },
  "ui.skip": { es: "Saltar a los servicios", en: "Skip to services" },
  "ui.privacy": { es: "Los datos de las clientas están ocultos en las capturas", en: "Client data is hidden in the screenshots" },
  "hero.role": { es: "Pauta, sitios web y automatización para negocios", en: "Paid ads, websites and automation for businesses" },
  "proof.see": { es: "Ver resultados", en: "See results" },
  "proof.seeProjects": { es: "Ver proyectos", en: "See projects" },
  "results.view": { es: "Ver captura de Meta", en: "View Meta screenshot" },
  "case.figure": { es: "conversaciones iniciadas en una campaña para Mafe Velásquez Estética", en: "conversations started in one campaign for Mafe Velásquez Estética" },
  "nav.services": { es: "Servicios", en: "Services" },
  "hero.ctaServices": { es: "Ver servicios", en: "See services" },
  "stats.cpr": { es: "Costo por conversación en la campaña de Mafe Velásquez", en: "Cost per conversation in the Mafe Velásquez campaign" },
  "srv.title": { es: "Qué puedo hacer por tu negocio", en: "What I can do for your business" },
  "srv.note": { es: "Puedes contratar uno solo o combinarlos", en: "Hire just one or combine them" },
  "srv.s1.name": { es: "Pauta en Meta y TikTok Ads", en: "Meta and TikTok Ads" },
  "srv.s1.desc": { es: "Para que te escriban personas interesadas en lo que vendes.", en: "So people interested in what you sell message you." },
  "srv.s1.l1": { es: "Investigación de mercado y competencia", en: "Market and competitor research" },
  "srv.s1.l2": { es: "Campañas hacia WhatsApp o tu tienda", en: "Campaigns to WhatsApp or your store" },
  "srv.s1.l3": { es: "Lectura de datos y ajustes", en: "Data review and adjustments" },
  "srv.s2.name": { es: "Contenido y mensajes de venta", en: "Content and sales messages" },
  "srv.s2.desc": { es: "Para que el anuncio llame la atención y el chat termine en cita o pedido.", en: "So the ad gets attention and the chat ends in a booking or order." },
  "srv.s2.l1": { es: "Creativos y textos para anuncios", en: "Ad creatives and copy" },
  "srv.s2.l2": { es: "Plan de tu perfil de Instagram", en: "Instagram profile plan" },
  "srv.s2.l3": { es: "Mensajes de cierre y recordatorio", en: "Closing and reminder messages" },
  "srv.s3.name": { es: "Sitios web y tiendas en línea", en: "Websites and online stores" },
  "srv.s3.desc": { es: "Para que te encuentren, vean lo que ofreces y te pidan sin vueltas.", en: "So people find you, see what you offer and order without friction." },
  "srv.s3.l1": { es: "Catálogo con botón a WhatsApp", en: "Catalog with a WhatsApp button" },
  "srv.s3.l2": { es: "Tienda o landing en Shopify", en: "Shopify store or landing page" },
  "srv.s3.l3": { es: "Píxel y medición de conversiones", en: "Pixel and conversion tracking" },
  "srv.s4.name": { es: "Automatización y sistemas a medida", en: "Automation and custom systems" },
  "srv.s4.desc": { es: "Para quitarte lo repetitivo y no depender de la memoria.", en: "To take repetitive work off your plate and stop relying on memory." },
  "srv.s4.l1": { es: "Agenda, caja y clientes en un solo lugar", en: "Calendar, cash and clients in one place" },
  "srv.s4.l2": { es: "Recordatorios por WhatsApp", en: "WhatsApp reminders" },
  "srv.s4.l3": { es: "Cotizadores y paneles conectados a tus datos", en: "Quoting tools and dashboards connected to your data" },
  "srv.cta": { es: "Cotizar este servicio", en: "Get a quote for this" },
  "results.disclaimer": { es: "Son campañas reales. Cada negocio responde distinto.", en: "These are real campaigns. Every business responds differently." },
  "footer.privacy": { es: "Política de privacidad", en: "Privacy policy (Spanish)" }
};

const STORAGE_KEY = "cc-portfolio-lang";

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const entry = translations[key];
    if (entry && entry[lang] != null) {
      el.innerHTML = entry[lang];
    }
  });
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
  });
  localStorage.setItem(STORAGE_KEY, lang);
}

function initLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const lang = saved === "en" ? "en" : "es";
  applyLang(lang);
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang-btn")));
  });
}

function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  items.forEach((el) => io.observe(el));
}

function initMobileNav() {
  const burger = document.getElementById("burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;
  const setOpen = (open) => {
    links.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) { setOpen(false); burger.focus(); }
  });
}

function initScroll() {
  const bar = document.querySelector(".scroll-progress");
  const mobileBar = document.querySelector(".mobile-bar");
  const contact = document.getElementById("contacto");
  const links = [...document.querySelectorAll(".nav-links a")];
  const targets = links.map((a) => document.querySelector(a.getAttribute("href")));
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    let current = -1;
    targets.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
    links.forEach((a, i) => {
      if (i === current) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    if (mobileBar && contact) mobileBar.classList.toggle("hidden", contact.getBoundingClientRect().top < innerHeight * 0.8);
  };
  addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener("resize", update);
  update();
}

function initSteps() {
  const tabs = [...document.querySelectorAll('.step-tabs [role="tab"]')];
  if (!tabs.length) return;
  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
  select(tabs[0]);
}

function initMetrics() {
  document.querySelectorAll(".result-card").forEach((card) => {
    const out = card.querySelector(".metric-explain");
    const buttons = card.querySelectorAll(".metric");
    buttons.forEach((btn) => btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const key = "explain." + btn.dataset.explain;
      out.setAttribute("data-i18n", key);
      out.textContent = translations[key][document.documentElement.lang];
    }));
  });
}

function initLightbox() {
  const dialog = document.querySelector(".lightbox");
  if (!dialog || !dialog.showModal) return;
  const big = dialog.querySelector("img");
  document.querySelectorAll(".result-shot, .shot-zoom").forEach((shot) => {
    shot.addEventListener("click", () => {
      const img = shot.querySelector("img");
      big.src = img.src;
      big.alt = img.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initReveal();
  initMobileNav();
  initScroll();
  initSteps();
  initMetrics();
  initLightbox();
});
