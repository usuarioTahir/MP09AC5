# Retro Computing Blog

Un blog dedicado a la historia de la computación clásica, explorando las computadoras que marcaron una era en los años 70, 80 y 90.

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-success)](https://your-username.github.io/retro-computing-blog/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![SCSS](https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white)](https://sass-lang.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

## Descripción del Proyecto

Este proyecto es un blog estático sobre computación retro desarrollado como parte de la actividad AC5 del módulo MP09 (Desenvolupament d'Aplicacions Web) del CFGS en ETP Xavier. El sitio presenta artículos informativos sobre ordenadores clásicos legendarios como el Commodore 64, Apple II y Sinclair ZX Spectrum.

## Características

-Diseño Responsive**: Adaptable a dispositivos móviles, tablets y escritorio
-Tema Claro/Oscuro**: Cambio dinámico de tema con persistencia en localStorage
-SCSS Modular**: Arquitectura CSS organizada y mantenible
-Accesible**: HTML semántico y etiquetas ARIA apropiadas
-Rendimiento**: CSS optimizado y JavaScript ligero
-Contenido: Artículos detallados sobre hardware clásico

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica del contenido
- **SCSS/Sass**: Preprocesador CSS con variables, mixins y organización modular
- **JavaScript (Vanilla)**: Funcionalidad del theme switcher sin dependencias
- **Google Fonts**: Tipografías "Press Start 2P" y "Roboto"
- **GitHub Pages**: Despliegue y hosting del sitio estático

## Estructura del Proyecto

```
retro-computing-blog/
├── index.html                 # Página principal
├── articulos/                 # Directorio de artículos
│   ├── commodore-64.html
│   ├── apple-ii.html
│   └── sinclair-zx-spectrum.html
├── css/
│   └── styles.css            # CSS compilado
├── scss/                      # Archivos fuente SCSS
│   ├── main.scss             # Archivo principal
│   ├── _variables.scss       # Variables y configuración
│   ├── _base.scss            # Estilos base
│   ├── _layout.scss          # Layouts y contenedores
│   ├── _components.scss      # Componentes reutilizables
│   └── _themes.scss          # Temas claro y oscuro
├── js/
│   └── theme-switcher.js     # Funcionalidad de cambio de tema
├── package.json              # Configuración de Node y scripts
└── README.md                 # Este archivo



## Scripts Disponibles

```json
"sass:build": "sass scss/main.scss css/styles.css"
"sass:watch": "sass --watch scss/main.scss css/styles.css"
"sass:prod": "sass scss/main.scss css/styles.css --style=compressed"
```

## Sistema de Temas

El proyecto incluye un sistema de cambio de tema claro/oscuro que:

- Detecta automáticamente la preferencia del sistema operativo
- Guarda la preferencia del usuario en localStorage
- Permite cambio manual mediante botón en la navegación
- Actualiza dinámicamente todos los colores y estilos

### Variables de Tema

Los colores se definen en `_themes.scss` usando custom properties de CSS:

```scss
:root {
  --color-primary: #2C3E50;
  --color-secondary: #E74C3C;
  --color-accent: #3498DB;
  --color-bg: #ECF0F1;
  --color-bg-card: #FFFFFF;
  
}


## Contenido del Blog

### Artículos Incluidos

1. **Commodore 64**: El ordenador personal más vendido de la historia
2. **Apple II**: La revolución de Steve Wozniak que transformó Apple
3. **Sinclair ZX Spectrum**: El fenómeno cultural que conquistó Europa

Cada artículo incluye:
- Historia y contexto del ordenador
- Especificaciones técnicas detalladas
- Impacto cultural y legado
- Imágenes representativas (placeholders con gradientes)

## Características Técnicas Destacadas

### HTML Semántico
- Uso apropiado de etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`)
- Metadatos SEO completos
- Etiquetas ARIA para accesibilidad

### SCSS Modular
- Arquitectura organizada por responsabilidad
- Variables reutilizables para colores y espaciados
- Mixins para responsive design
- Anidación eficiente y mantenible

### JavaScript
- Código modular con IIFE (Immediately Invoked Function Expression)
- Comentarios JSDoc para documentación
- Event listeners optimizados
- Manejo de preferencias del sistema

