# Estudio Jurídico Barrenechea — sitio web

Sitio web estático (HTML + CSS + JS, sin build) de un estudio de abogados con sede en Lima, Perú.
Se abre con doble clic en `index.html` o se sube tal cual a cualquier hosting.

## Reglas permanentes del usuario
- **Responder siempre en español.** Textos del sitio en tono cálido y de "usted".
- **Bitácora de prompts:** cada prompt que dé el usuario se guarda en `prompt.md` (formato: "## Prompt N — fecha", prompt textual en cita y notas de interpretación). Van 3 prompts (2026-12-17).
- **El usuario dicta por voz:** hay errores de transcripción. Ya vistos: "giro" = **hero** (el banner), "Iván" = Yvan, "homebar" = barra de navegación. Interpretar con criterio, anotar la interpretación en `prompt.md` y avisar en la respuesta cuando haya duda real.
- **Diseño:** moderno, elegante, "la mejor página". **Ninguna esquina cuadrada ni forma en punta**: todo redondeado (pastillas, arcos, hojas). Mucho movimiento, pero fluido (nada trabado).
- **Colores:** los del logo (`logo/`): azul marino `#10223A`, dorado `#B58F52`, crema `#F6F2E9`.
- **Carruseles** que se muevan con el mouse (arrastrar) y con el dedo; responsive; en computador todo debe verse bien.
- **Pensar como el cliente:** alguien con un problema legal, probablemente nervioso y desde el celular. Acción principal siempre a mano: WhatsApp y el formulario "cuéntenos su caso".
- **Skills de diseño y animación** instaladas en `.claude/skills/` (impeccable, design-taste-frontend y las de Emil Kowalski: animate, choreograph, gestures, mobile-native, etc.): aplicarlas al tocar la interfaz. Si chocan con lo que pide el usuario (p. ej. design-taste prohíbe carruseles), **manda el usuario**.
- **Privacidad:** no poner el correo ni datos personales del usuario en el sitio ni en servicios externos.
- No prometer resultados en los textos ("ganamos sus casos"): la publicidad de abogados suele restringirlo.

## Estructura
```
index.html          Estructura de la página (secciones y botones)
css/styles.css      Todo el diseño, tokens de color, animaciones
js/datos.js         ★ DATOS EDITABLES: servicios, equipo, valores, misión/visión, pasos, preguntas, WhatsApp
js/app.js           Comportamiento: arma las secciones desde datos.js, carruseles, menú, formulario, animaciones
assets/img/         Imágenes optimizadas (las originales pesaban ~45 MB; estas ~2 MB)
assets/fonts/       Fuentes propias: Bricolage Grotesque (títulos), Figtree (texto), Cormorant Garamond (logo)
equipo/             Fotos originales del equipo, formato "Nombre Apellidos (cargo).png"
imagenes/ , logo/   Originales del cliente (no se publican tal cual)
prompt.md           Bitácora de prompts
PRODUCT.md          Verdad del producto (lo pide la skill Impeccable)
```

## Orden de la página (pedido del usuario, 2026-12-17)
Banner (hero) → cintas → **Servicios** → Quiénes somos (+ misión/visión + **valores**) → Cómo trabajamos → Equipo → Preguntas frecuentes → Contacto → pie.
Menú: Servicios · Nosotros · Equipo · Preguntas · Contacto. *(Interpretación de "que primero esté nuestros servicios y los otros más abajo": confirmar con el usuario.)*

## Cómo editar contenido (sin tocar HTML/CSS)
- **Servicios:** `servicios` en `js/datos.js`. Son 12 (las especialidades de Héctor) y salen **4 por fila** en computador; al final va la tarjeta ancha "Aún no lo sé" (`servicioDuda`). Imagen en `assets/img/`.
- **Equipo:** copiar la foto a `equipo/` con el formato `Nombre Apellidos (cargo).png`, recortar/optimizar a `assets/img/` (ver `equipo-hector.jpg`: recorte del rostro 700×800, sin el logo que trae arriba la foto original) y agregar un bloque en `equipo` (rol, cargo, descripción, `especialidades`). Roles: "Abogado principal", "Abogado", "Asistente legal". Sin foto → monograma con iniciales.
- **WhatsApp:** `estudio.whatsapp` (solo dígitos con código de país, ej. `51987654321`).
- Las imágenes se optimizaron con PowerShell (System.Drawing, JPEG q≈78-82, ancho máx. 900–1344).

## PENDIENTES (datos que faltan del cliente)
1. **Número de WhatsApp completo.** El usuario dictó "997 45 54" (solo 7 dígitos; un celular peruano tiene 9). Está como `519974554XX`: mientras tenga letras, los botones abren WhatsApp pidiendo elegir contacto (a propósito, para no escribirle a un número ajeno).
2. **Asistentes legales y otros abogados:** faltan nombres, fotos y descripciones. (Yvan Robles Trujillo **no** trabaja en el estudio: el usuario pidió quitarlo; Héctor Teófilo Barrenechea Rosales es el abogado principal.)
3. **Valores reales del estudio** (los 6 actuales son propuestos).
4. **Servicios:** las 12 ramas son las especialidades que dictó el usuario para Héctor; los resúmenes y "temas" de cada una son redacción mía, revisar.
5. Dirección exacta, horarios, teléfono fijo, redes sociales, dominio (para la imagen de compartir/Open Graph).
6. Las imágenes `barrenechea_abogados_*.jpg` son de marca (con el logo en carteles); no presentarlas como fotos reales de la oficina.

## Decisiones de diseño
- **Forma-marca:** el arco del logo. Imágenes en arco, secciones como "hojas" redondeadas que se apilan, botones pastilla. **Barra de navegación completa** (todo el ancho, esquinas inferiores redondeadas), **siempre visible** al bajar. En celular y tableta (<1000 px) lleva el logo, un botón de **WhatsApp** (solo ícono en celular) y un botón **"Menú ☰"** (cambia a "Cerrar ✕"). El menú es un **recuadro desplegable** bajo la barra (310 px, con animación, se cierra al tocar fuera o elegir una opción), sin botón de WhatsApp adentro. En computador se ven los enlaces directos.
- **Logo recreado en SVG** (emblema + Cormorant Garamond) para que sea nítido y escale; el original está en `logo/`.
- **Carruseles** (desplazamiento nativo con imanes `scroll-snap` → fluido y 1:1 con el dedo; con mouse se arrastra con inercia, también teclado). Banner, valores y preguntas: carrusel siempre. Quiénes somos + misión/visión y servicios: carrusel solo en celular/tableta. Equipo: carrusel (hoy 1 persona). Sin flechas; solo puntos (los servicios no llevan controles).
- **Banner en celular:** título → fotos (carrusel) → subtexto → botones WhatsApp y Ver servicios → temas de derecho (fila que se desliza) → datos de confianza.
- **Temas de derecho en el banner** (`[data-areas]`, se arman desde `servicios[].corto` en `datos.js`) + los dos globos sobre la foto: todos son enlaces a `#contacto` con `data-servicio`; al tocarlos se elige ese tipo de caso en el formulario y, al llegar, el campo y la tarjeta se resaltan.
- Ojo técnico: una fila con `flex-wrap:nowrap` dentro de un grid con `display:contents` ensancha toda la página si el hijo no lleva `min-width:0` (ya corregido en `.hero__grid`/`.hero__copy>*`).
- **Contacto:** primero la consulta: formulario con nombre, apellido, correo, celular, tipo de caso y relato; luego el botón directo de WhatsApp. Arma un mensaje y abre WhatsApp (no hay servidor; para recibirlo por correo hay que sumar un servicio de formularios).
- **Animaciones:** solo `transform`/`opacity`/`clip-path`/`translate`/`scale` (compositor). Cortina de entrada con el arco del logo (una vez por visita), banner coreografiado, titulares palabra por palabra con barrita dorada, aparición al hacer scroll, parallax con CSS (`animation-timeline: view()`), tarjetas que crecen al entrar al carrusel, dos cintas en sentidos opuestos, botones magnéticos, ícono de WhatsApp que se agita cada 8 s, anillos en los pasos sincronizados con la línea. Respeta `prefers-reduced-motion` y el hover solo en dispositivos con mouse.
- `?estatico` al final de la URL muestra todo sin animar (útil para pruebas o imprimir).
- Se quitó la galería "Una defensa seria, un trato cercano" (el usuario la pidió fuera).

## Cómo verificar cambios
- Edge/Chrome headless por CDP: `probar2.mjs` en el scratchpad de la sesión (estructura, desbordes a 320/390/768/1024/1440, arrastre con mouse, deslizamiento táctil, formulario, movimiento reducido, capturas). Estado al 2026-12-17: sin desbordes, sin errores de consola (solo el aviso del número de WhatsApp), 13 tarjetas de servicio en filas de 4, arrastre OK en mouse y en dedo.
- Detector de Impeccable: `.claude/skills/impeccable/scripts/impeccable detect --json index.html css/styles.css js/app.js`. Pendientes aceptados: paleta crema (viene del logo), cinta infinita (pedida) y "cramped-padding" (falso positivo: el margen lo da `.wrap`).
- Impeccable avisó que su "hook" de revisión automática no está instalado (a propósito: ejecuta un programa en cada edición). Se activa con `/impeccable doctor`.
