// ─────────────────────────────────────────────────────────────
// Todo el contenido editable de la web está aquí.
// Cambia precios, textos, extras y el número de WhatsApp sin tocar los componentes.
// ─────────────────────────────────────────────────────────────

// Número de WhatsApp con código de país, sin + ni espacios. Ej: '51987654321'.
// Si lo dejas vacío, el botón abre WhatsApp para que la persona elija el contacto.
export const WHATSAPP = '';
export const EMAIL = '[correo de contacto]';

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Precios', href: '#precios' },
  { label: 'Cotizador', href: '#cotizador' },
];

export const MARQUEE = [
  'Landing pages',
  'Tiendas virtuales',
  'Sistemas a medida',
  'Paneles de datos',
  'Bots de WhatsApp',
  'Integración con SAP',
  'React',
  'Node.js',
  'Culqi',
  'Mercado Pago',
];

export const WORKS = [
  { id: 'resto', kind: 'Restaurante', title: 'Carta digital y reservas', tag: 'Web + reservas', bg: '#08304d', dark: true },
  { id: 'tienda', kind: 'Tienda', title: 'Catálogo con pagos en línea', tag: 'E-commerce', bg: '#0b98a6', dark: true },
  { id: 'inventario', kind: 'Inventario', title: 'Stock con alertas automáticas', tag: 'Sistema a medida', bg: '#070d14', dark: true },
  { id: 'panel', kind: 'Panel de ventas', title: 'Tus números en una pantalla', tag: 'Datos + SAP', bg: '#06717d', dark: true },
  { id: 'citas', kind: 'Clínica', title: 'Citas en línea sin llamadas', tag: 'Web + agenda', bg: '#ff7a5c' },
  { id: 'landing', kind: 'Campaña', title: 'Landing que convierte anuncios', tag: 'Landing page', bg: '#8ff5f8' },
];

// Proyectos reales publicados. Para sumar uno nuevo, copia el bloque de Dataminds,
// cambia los datos y pon sus capturas en public/proyectos/ (formato .webp o .jpg).
export const PROJECTS = [
  {
    name: 'Dataminds',
    kind: 'Web corporativa',
    url: 'https://somos.dataminds-tech.com/',
    domain: 'somos.dataminds-tech.com',
    desc: 'Sitio de la consultora SAP: globo terráqueo 3D que se gira con el mouse, pantalla de carga con mapa animado, casos de éxito con diagramas y formulario de contacto.',
    tags: ['Globo 3D interactivo', 'Pantalla de carga', 'Casos con diagramas', 'Formulario de contacto'],
    image: 'proyectos/dataminds-portada.webp',
    extra: { image: 'proyectos/dataminds-carga.webp', label: 'Pantalla de carga' },
  },
];

export const SERVICES = [
  { n: '01', name: 'Landing pages', desc: 'Una página que convierte visitas en mensajes de WhatsApp.', preview: 'landing' },
  { n: '02', name: 'Webs corporativas', desc: 'Tu empresa presentada como se merece, en 5 a 15 páginas.', preview: 'resto' },
  { n: '03', name: 'Tiendas virtuales', desc: 'Catálogo, carrito y cobro con Culqi, Izipay o Mercado Pago.', preview: 'tienda' },
  { n: '04', name: 'Sistemas a medida', desc: 'Inventario, asistencia, reservas, cotizaciones: lo que tu operación pida.', preview: 'inventario' },
  { n: '05', name: 'Paneles y reportes', desc: 'Tus números del día en una pantalla, sin pelearte con Excel.', preview: 'panel' },
  { n: '06', name: 'Bots y automatización', desc: 'WhatsApp que responde solo y tareas repetidas que corren sin ti.', preview: 'citas' },
  { n: '07', name: 'Integración con SAP y ERP', desc: 'Tu web conversa con el sistema que ya usa tu empresa.', preview: 'panel' },
];

export const PLANS = [
  {
    tier: 'Para arrancar',
    name: 'Landing page',
    price: 'S/ 800',
    note: '+ IGV · lista en 5 días hábiles',
    items: ['Una página con tu propuesta', 'Formulario y WhatsApp', 'Adaptada al celular', 'Hosting y dominio el primer año'],
  },
  {
    tier: 'Para crecer',
    name: 'Web informativa',
    price: 'S/ 1,200',
    note: '+ IGV · lista en 10 días hábiles',
    items: ['Hasta 5 secciones', 'Diseño a la medida de tu marca', 'Capacitación para editarla', 'Hosting y dominio el primer año'],
    featured: true,
  },
  {
    tier: 'Para operar',
    name: 'Sistema a medida',
    price: 'S/ 4,500',
    from: true,
    note: '+ IGV · desde 30 días hábiles',
    items: ['Usuarios, roles y reportes', 'Hecho para tu proceso', 'Puede conectarse a tu ERP', 'Garantía de 30 días'],
  },
];

// Cotizador
export const TIPOS = [
  { id: 'landing', name: 'Landing page', desc: 'Una página para captar clientes', price: 800, days: 5 },
  { id: 'web', name: 'Web informativa', desc: 'Hasta 5 secciones', price: 1200, days: 10 },
  { id: 'corp', name: 'Web corporativa', desc: 'De 8 a 15 páginas a medida', price: 2800, days: 20 },
  { id: 'tienda', name: 'Tienda virtual', desc: 'Catálogo, carrito y pagos', price: 2500, days: 20 },
  { id: 'sistema', name: 'Sistema a medida', desc: 'Inventario, asistencia, reservas…', price: 4500, days: 30 },
];

export const EXTRAS = [
  { id: 'logo', name: 'Logo e identidad básica', price: 350, days: 3 },
  { id: 'blog', name: 'Blog administrable', price: 300, days: 2 },
  { id: 'pagos', name: 'Pagos en línea (Culqi, Izipay o Mercado Pago)', price: 400, days: 3 },
  { id: 'reservas', name: 'Reservas o citas en línea', price: 600, days: 4 },
  { id: 'bot', name: 'Bot de WhatsApp con respuestas automáticas', price: 800, days: 5 },
  { id: 'panel', name: 'Panel con reportes y gráficos', price: 900, days: 5 },
  { id: 'erp', name: 'Conexión con tu ERP o SAP', price: 1200, days: 7 },
  { id: 'idioma', name: 'Segundo idioma', price: 400, days: 3 },
];

export const PAGE_PRICE = 120;
export const IGV = 0.18;
export const EXPRESS = 0.25;

export const STEPS = [
  { n: '01', title: 'Cotizas', text: 'Armas tu proyecto en el cotizador y nos lo envías por WhatsApp. Un minuto, en serio.' },
  { n: '02', title: 'Conversamos', text: '20 minutos para entender tu negocio, confirmar el alcance y el precio final.' },
  { n: '03', title: 'Construimos', text: 'Pagas el 50% y empezamos. Ves avances durante todo el proyecto, nada de cajas negras.' },
  { n: '04', title: 'Lanzamos', text: 'Te entregamos todo funcionando, te enseñamos a usarlo y pagas el 50% restante.' },
];

export const FAQ = [
  { q: '¿Los precios incluyen IGV?', a: 'Los precios se muestran sin IGV y el cotizador te suma el 18% para que veas el total real desde el inicio.' },
  { q: '¿El dominio y el código son míos?', a: 'Sí. El dominio se registra a tu nombre y al terminar te entregamos los accesos y el código del proyecto.' },
  { q: '¿Hacen sistemas a medida?', a: 'Sí: inventario, asistencia, reservas, cotizaciones, paneles con reportes o conexión con tu ERP. Parten desde S/ 4,500 + IGV y el precio final depende del alcance.' },
  { q: '¿Cómo pago?', a: '50% para empezar y 50% al recibir tu proyecto, por transferencia, Yape o Plin.' },
  { q: '¿Y después del primer año?', a: 'Puedes renovar hosting, dominio y soporte por S/ 450 al año, o llevarte tu web a otro proveedor.' },
];
