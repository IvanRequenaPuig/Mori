# Mori — La Colección Matcha

**Landing page interactiva de producto** para un atelier de té matcha.  
Experiencia de scroll cinematográfica, vertidos animados en canvas y ritual de preparación paso a paso.

![Hero — Verde a cámara lenta](https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7ee2862e-2537-470c-9b51-6a007b877f5f_original.jpg)

---

## Autor

**Iván Requena Puig**  
Desarrollo front-end · Diseño de interacción · Experiencias web inmersivas

---

## Descripción del proyecto

**Mori** presenta tres vertidos de matcha (El Original, Frutos Rojos y Yuzu Fizz) a través de una experiencia de scroll-driven storytelling:

- Un **hero sticky** con cámara virtual que se acerca al vaso mientras el matcha se vierte en tiempo real.
- **Tarjetas de sabor orbitantes** alrededor del vaso.
- **Animación procedural de líquidos** (chorro, menisco, ondas, hielo flotante, mezcla de tinte) dibujada en `<canvas>`.
- **Notas de cata** en diálogo modal con receta e ingredientes.
- **Sección ritual** con pasos expandibles y temporizador de batido de 20 segundos.
- Diseño **responsive** (móvil, tablet, desktop) y respeto a `prefers-reduced-motion`.

Todo el copy está en **español**.

---

## Funcionalidades principales

| Funcionalidad | Descripción |
|---------------|-------------|
| **Scroll-driven pour** | El progreso del scroll controla la animación del vertido entre los tres sabores. |
| **Cámara virtual** | Transformaciones CSS 3D (translate + scale) sincronizadas con el scroll. |
| **Canvas de líquido** | Simulación de chorro, superficie ondulada, hielo que se mueve, tinte y burbujas. |
| **Órbita de tarjetas** | Tres flavor-cards que orbitan el vaso con perspectiva y profundidad. |
| **Selector de sabor** | Tabs, swipe táctil y teclado (← → Home End) para cambiar de vertido. |
| **Notas de cata** | Modal con descripción, lista de ingredientes y botón “Preparar este vertido”. |
| **Ritual de preparación** | Acordeón de 3 pasos + temporizador de 20 s para el batido. |
| **Accesibilidad** | Skip-link, `aria-*`, focus visible, `inert`, `prefers-reduced-motion`. |
| **Responsive** | Layouts distintos para móvil (<700 px), landscape y desktop. |

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| **Estructura** | HTML5 semántico |
| **Estilos** | CSS moderno (custom properties, clamp, container queries implícitas, clip-path, backdrop-filter) |
| **Tipografía** | [Instrument Serif](https://github.com/Instrument/instrument-serif) + [DM Sans](https://github.com/googlefonts/dm-fonts) (Google Fonts / SIL OFL) |
| **Interactividad** | JavaScript vanilla (ES2020+) |
| **Animación de líquido** | Canvas 2D (dibujo procedural frame a frame) |
| **Scroll** | Sticky + requestAnimationFrame + IntersectionObserver |
| **Imágenes** | AVIF / WebP alojadas en Supabase Storage |
| **Sin dependencias** | Cero frameworks, cero librerías de animación |

---

## Estructura del proyecto

```
mori-matcha/
├── index.html          # Marcado semántico en español
├── css/
│   └── styles.css      # Todos los estilos (≈25 KB)
├── js/
│   ├── helpers.js      # Smooth scroll de anclas + links externos
│   └── app.js          # Lógica principal: pours, canvas, cámara, timer…
├── README.md           # Este documento
└── assets/             # (opcional) capturas locales
```

Los assets fotográficos se cargan desde CDN (Supabase). No es necesario descargarlos para que la página funcione.

---

## Cómo ejecutar

### Opción rápida (servidor local)

```bash
# Desde la carpeta del proyecto
npx serve .
# o
python3 -m http.server 8080
```

Abre `http://localhost:8080` (o el puerto que indique).

### Abrir directamente

Puedes abrir `index.html` en el navegador. Algunas funciones de canvas y fuentes se comportan mejor con un servidor HTTP (CORS / module).

---

## Interacciones clave

1. **Scroll vertical** en el hero → avanza el vertido y el zoom de cámara.
2. **Tabs inferiores** o **swipe horizontal** → salta a otro sabor con animación de seek.
3. **Click en tarjeta orbitante** → abre notas de cata o cambia de sabor.
4. **“Notas de cata”** → modal con receta.
5. **“Preparar este vertido”** → lleva al ritual y adapta el texto del paso final.
6. **Temporizador** en el paso 02 → cuenta 20 segundos de batido.

---

## Capturas de pantalla (referencia)

> Las imágenes siguientes son assets oficiales del proyecto (mismo set que usa la página).

| Vista | Descripción |
|-------|-------------|
| **Hero — El Original** | Vaso con matcha verde, tarjetas orbitando, tipografía grande “Verde, a cámara lenta.” |
| **Hero — Frutos Rojos** | Transición a tonos rosa/rojo, fresa y leche. |
| **Hero — Yuzu Fizz** | Tonos dorados, burbujas y yuzu. |
| **Colección** | Tres tarjetas de producto con hover que revela el vaso terminado. |
| **Ritual** | Foto del batidor de bambú + pasos de preparación. |
| **Modal de notas** | Foto del vaso + lista de ingredientes + CTA. |

Imagen principal (Open Graph):

![Mori Matcha Collection](https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/7ee2862e-2537-470c-9b51-6a007b877f5f_original.jpg)

---

## Decisiones de diseño / técnica

- **Un solo archivo de estilos** para facilitar el estudio del código.
- **Sin framework** para maximizar el control del timing del scroll y del canvas.
- **Coordenadas compartidas** entre la foto del vaso, la máscara del cristal y el canvas de líquido.
- **Reconstrucción bidireccional**: el scroll hacia atrás regenera el mismo menisco, reflejos y hielo.
- **Reduced motion**: desactiva el travel de scroll y las animaciones de cámara.

---

## Licencias

- **Código del proyecto**: uso libre para portfolio y estudio (crédito apreciado).
- **Fuentes**:
  - Instrument Serif — SIL Open Font License 1.1  
  - DM Sans — SIL Open Font License 1.1  
- **Imágenes / assets visuales**: propiedad del proyecto Mori / autor original de los assets.

---

## Créditos

**Autor del desarrollo y adaptación al español:**  
**Iván Requena Puig**

Experiencia original inspirada en un diseño de producto de alto nivel para un tea atelier de matcha.

---

## Contacto / portfolio

Si quieres ver más trabajos de **Iván Requena Puig**, no dudes en contactar o visitar su portfolio.

---

*Verde, a cámara lenta.*  
© Mori Tea Atelier · Adaptación y desarrollo por Iván Requena Puig
