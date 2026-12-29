# Lista de verificación antes de publicar (Sección 20 del Manual Estratégico)

Todos los datos globales del sitio web de **NEXUS Soluciones Financieras** se editan en un único archivo:

- [`assets/js/nexus-config.js`](assets/js/nexus-config.js)

Antes de lanzar el sitio a producción, confirma con Dirección, Comercial y Legal:

1. **Modalidad exacta del plan y condición de entrega**: actualizar el resumen en `como-funciona/index.html`, las páginas de categoría y `preguntas-frecuentes/index.html`.
2. **Razón social, RIF y domicilio fiscal**: actualizar `legal.razonSocial`, `legal.rif` y `legal.domicilioFiscal` en `assets/js/nexus-config.js`.
3. **Canales oficiales**: confirmar vigencia del WhatsApp (`+58 412-0536209`), Instagram (`@nexusoficial_venezuela`), dominio propio y correo corporativo.
4. **Sede Guatire**: completar la dirección exacta, punto de referencia, enlace directo de Google Maps y horario oficial en `sedePrincipal`.
5. **Jornada de apertura (`/apertura/`)**: confirmar fecha/horario de atención presencial en `apertura` dentro de `assets/js/nexus-config.js`.
6. **Medios de pago autorizados**: listar titular y bancos oficiales solo cuando Administración los apruebe por escrito.
7. **Textos legales**: reemplazar los borradores base en `privacidad/`, `terminos/` y `cookies/` por los documentos revisados por abogado.
8. **Fotografías propias autorizadas**: incorporar fotos reales de la sede, el equipo y los productos cuando estén disponibles y autorizadas (no usar fotos de archivo como testimonios).
9. **Dominio en `sitemap.xml`**: sustituir `https://nexusfinancieras.com` por el dominio definitivo de la empresa.
