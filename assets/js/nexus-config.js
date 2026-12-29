/**
 * NEXUS Soluciones Financieras — Configuración Centralizada del Sitio
 * -------------------------------------------------------------------
 * Actualiza los datos en este único archivo cuando dirección, comercial
 * y el área legal validen los puntos de la Sección 20 del Manual Estratégico.
 * Todo el sitio (enlaces de WhatsApp, verificador de canales, sede y pie)
 * lee automáticamente estos valores.
 */
window.NEXUS_CONFIG = {
  brand: {
    name: 'NEXUS Soluciones Financieras',
    shortName: 'NEXUS',
    tagline: 'NEXUS llegó para quedarse.',
    description:
      'NEXUS Soluciones Financieras presenta planes de financiamiento para carros, motos, casas y línea blanca, con orientación sobre opciones, requisitos y proceso.',
    year: 2026
  },

  /* Datos legales — Sección 20 (Puntos 2 y 6). Actualizar antes de lanzar a producción */
  legal: {
    razonSocial: 'NEXUS Soluciones Financieras (Razón social por confirmar)',
    rif: 'Por confirmar antes de publicación',
    registroMercantil: 'Por confirmar en registro oficial',
    domicilioFiscal: 'Guatire, estado Miranda, Venezuela',
    vigenciaFecha: '29 de diciembre de 2026',
    asesoriaSinCostoTexto: 'La primera orientación comercial se coordina con un asesor oficial.'
  },

  /* Canales oficiales verificables — Sección 14 y Sección 18 */
  channels: {
    whatsappNumberRaw: '584120536209',
    whatsappDisplay: '+58 412-0536209',
    whatsappVerifiedDate: '29/12/2026',
    instagramHandle: '@nexusoficial_venezuela',
    instagramUrl: 'https://www.instagram.com/nexusoficial_venezuela/',
    email: 'contacto@nexusfinancieras.com',
    reportChannelLabel: 'WhatsApp oficial (+58 412-0536209)',
    responseTime: 'en horario laboral por orden de llegada',
    paymentPolicy:
      'Los medios de pago y datos del titular oficial se entregan exclusivamente por escrito junto a la ficha vigente de tu plan.',
    officialHandlesForVerifier: [
      '584120536209',
      '04120536209',
      '4120536209',
      '@nexusoficial_venezuela',
      'nexusoficial_venezuela',
      'contacto@nexusfinancieras.com'
    ]
  },

  /* Sede principal — Sección 8 (Guatire) */
  sedePrincipal: {
    ciudad: 'Guatire',
    titulo: 'NEXUS Guatire',
    direccion: 'Guatire, estado Miranda (dirección exacta confirmada al agendar tu visita)',
    referencia: 'Punto de referencia enviado por canal oficial al confirmar cita',
    horario: 'Lunes a viernes, horario comercial (confirmar antes de asistir)',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Guatire,+Miranda,+Venezuela',
    telefono: '+58 412-0536209'
  },

  /* Página de apertura (/apertura/) — Ajustar fecha y horario al confirmar inauguración */
  apertura: {
    etiqueta: 'Jornada de apertura y orientación presencial',
    sedeEtiqueta: 'Sede NEXUS Guatire · Atención organizada por cita',
    horarioCita: 'Lunes a viernes · Mañana (9:00 a. m. – 12:00 m.) y Tarde (1:30 p. m. – 4:30 p. m.)',
    estadoBanner: 'Agenda abierta para recibir orientación presencial sin filas',
    notaCupos: 'Cada sesión de orientación es individual y con horario confirmado para explicarte tu plan sin prisa.'
  },

  /* Mensajes precargados exactos de WhatsApp — Sección 14 (p. 30) */
  whatsappMessages: {
    general: 'Hola, NEXUS. Vi su web y quiero información sobre un plan.',
    carros: 'Hola, quiero conocer las opciones para un carro. Mi ciudad es: ',
    motos: 'Hola, me interesa un plan para una moto. Mi ciudad es: ',
    casas: 'Hola, quiero agendar una asesoría sobre planes de casa.',
    lineaBlanca: 'Hola, quiero consultar este equipo: ',
    verificacion: 'Hola, quiero verificar si este contacto es de NEXUS: ',
    apertura: 'Hola, NEXUS. Vi la página de apertura y quiero agendar una orientación presencial. Mi meta es: '
  }
};
