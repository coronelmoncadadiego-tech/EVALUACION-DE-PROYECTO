# DanzaViva Frontera · Patrimonio Dancístico Cúcuta

Prototipo responsive de acceso abierto para documentar y compartir el patrimonio
dancístico de Cúcuta y Los Patios.

## Ver la página

Abre `index.html` (también aparece como `INDEX.HTML` en Windows) con doble clic.
Es una página independiente con estilos y funcionalidades integrados; no requiere
Node.js, instalación ni terminal. Puedes copiar el archivo a otra carpeta y
abrirlo en un navegador moderno.

La app React/Vite modular también está disponible como fuente en `src/` y se
puede ejecutar con:

```bash
npm install
npm run dev
```

Para comprobar la versión de producción:

```bash
npm run build
npm run preview
```

La salida `dist/` de Vite se puede desplegar en Vercel, Netlify o un servidor
estático compatible.

## Qué incluye el prototipo

- Archivo de cuatro fichas, búsqueda en tiempo real y filtros por danza,
  municipio y tipo de recurso.
- Fichas detalladas con atribución/licencia, contexto y planimetría textual.
- Vista previa y descarga de PDF generados en el navegador; dos guías docentes.
- Reproducción de un pulso rítmico sintético mediante Web Audio. Es una
  demostración funcional, **no** una grabación patrimonial ni un archivo MP3.
- Formulario con validaciones de tipo/tamaño, autorizaciones obligatorias y
  mensaje de recepción. Los archivos y datos se mantienen solo en memoria de la
  pestaña; no se envían a ningún servidor.
- Cola editorial de demostración con dos aportes de muestra; aprobar/rechazar
  solo cambia el estado local de la sesión.

## Antes de recibir aportes reales

Este repositorio es frontend de demostración, no un sistema de producción para
tratar datos personales. El panel de curaduría **no tiene autenticación** y no
debe usarse para revisar casos reales. Antes de desplegar un flujo real:

1. Conecta Supabase y crea el esquema inicial de `supabase/schema.sql`.
2. Implementa el envío a través de una Edge Function o API protegida, validación
   de archivos en servidor, límites de tamaño y controles contra spam.
3. Usa un bucket privado de cuarentena y URLs firmadas; mueve los archivos a
   publicación solo tras la curaduría.
4. Protege el panel con autenticación y roles editoriales; no expongas credenciales
   `service_role` en el cliente.
5. Publica la identidad del responsable, finalidades, canales para ejercer
   derechos, conservación y demás información del tratamiento de datos.
6. Sustituye la muestra de audio sintética por grabaciones autorizadas, con
   atribución, licencia y consentimiento documentados.
7. Revisa las licencias y autorizaciones de cada documento antes de publicarlo.

Las políticas incluidas en `supabase/schema.sql` habilitan lectura anónima de
recursos publicados. No habilitan la recepción anónima de aportes ni la subida de
archivos.
