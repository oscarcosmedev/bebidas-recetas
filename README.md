# 🍹 Bebidas & Recetas

Una aplicación web moderna para buscar y gestionar recetas de cócteles y bebidas, construida con React, TypeScript y Vite.

## 📋 Descripción

Esta aplicación permite a los usuarios buscar recetas de cócteles por ingredientes y categorías, ver detalles completos de cada receta, y guardar sus favoritos. Utiliza la API pública de [TheCocktailDB](https://www.thecocktaildb.com/) para obtener información actualizada sobre miles de recetas de bebidas.

## 🌐 Demo en Vivo

🚀 **[Ver Aplicación en Vivo](https://thunderous-puffpuff-1722fb.netlify.app/)**

Prueba la aplicación directamente en tu navegador sin necesidad de instalación.

## ✨ Características

- 🔍 **Búsqueda avanzada**: Busca recetas por ingredientes y categorías
- 🤖 **Generación con IA**: Crea recetas personalizadas usando inteligencia artificial
- 📱 **Diseño responsivo**: Optimizado para dispositivos móviles y desktop
- ⭐ **Sistema de favoritos**: Guarda tus recetas preferidas localmente
- 🎨 **Interfaz moderna**: Diseño atractivo con Tailwind CSS
- 🚀 **Rendimiento optimizado**: Lazy loading y code splitting
- 🔔 **Notificaciones**: Feedback visual para las acciones del usuario
- 📦 **Gestión de estado**: Estado global con Zustand
- 🛡️ **Validación de datos**: Esquemas seguros con Zod
- ⚡ **Streaming en tiempo real**: Respuestas de IA mostradas en tiempo real

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de construcción y desarrollo
- **React Router DOM** - Enrutamiento del lado del cliente
- **Tailwind CSS 4** - Framework de CSS utilitario

### Gestión de Estado y Datos
- **Zustand** - Gestión de estado global ligera
- **Axios** - Cliente HTTP para peticiones a la API
- **Zod** - Validación y parsing de esquemas

### Inteligencia Artificial
- **AI SDK** - Framework para integración de IA con streaming
- **OpenRouter** - Proveedor de acceso a modelos de IA (Llama 3.3)

### UI/UX
- **Headless UI** - Componentes accesibles sin estilos
- **Heroicons** - Iconos SVG optimizados

### Herramientas de Desarrollo
- **ESLint** - Linter para JavaScript/TypeScript
- **TypeScript ESLint** - Reglas específicas para TypeScript

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd bebidas-recetas
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Configura las variables de entorno (opcional para IA)**
   ```bash
   # Copia el archivo de ejemplo
   cp .env.example .env
   
   # Edita el archivo .env y agrega tu API key real
   # VITE_OPENROUTER_KEY=tu_api_key_real_aqui
   ```
   
   > ⚠️ **Importante**: Nunca subas tu archivo `.env` al repositorio. Ya está incluido en `.gitignore`.

5. **Abre tu navegador**
   ```
   http://localhost:5173
   ```

## 📜 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter para revisar el código

## 🏗️ Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── DrinkCard.tsx   # Tarjeta de bebida
│   ├── GenerateAI.tsx  # Página de generación con IA
│   ├── Header.tsx      # Cabecera con navegación y búsqueda
│   ├── Modal.tsx       # Modal para detalles de recetas
│   └── Notification.tsx # Sistema de notificaciones
├── layouts/
│   └── Layout.tsx      # Layout principal de la aplicación
├── lib/                # Configuraciones y utilidades
│   ├── ai.ts          # Configuración de OpenRouter
│   └── axios.ts       # Configuración de Axios
├── router/
│   └── router.tsx      # Configuración de rutas
├── schemas/
│   └── recipes-schema.ts # Esquemas de validación con Zod
├── services/
│   ├── AIService.ts    # Servicios para IA
│   └── RecipeService.ts # Servicios para la API de recetas
├── stores/             # Gestión de estado con Zustand
│   ├── aiSlice.ts      # Estado para funcionalidad de IA
│   ├── favoritesSlice.ts
│   ├── notificationSlice.ts
│   ├── recipeSlice.ts
│   └── useAppStore.ts
├── types/
│   └── index.ts        # Definiciones de tipos TypeScript
└── views/              # Páginas principales
    ├── FavoritesPage.tsx
    └── IndexPage.tsx
```

## 🎯 Funcionalidades Principales

### Búsqueda de Recetas
- Filtrado por ingredientes (vodka, tequila, café, etc.)
- Filtrado por categorías (Ordinary Drink, Cocktail, Shot, etc.)
- Validación de formularios con feedback visual

### 🤖 Generación de Recetas con IA
- Crea recetas personalizadas usando inteligencia artificial
- Interfaz intuitiva en `/generate`
- Streaming de respuestas en tiempo real
- Powered by Llama 3.3 a través de OpenRouter

### ⭐ Gestión de Favoritos
- Añade recetas a favoritos con un clic
- Almacenamiento local persistente
- Gestión completa de la lista de favoritos

### 📖 Detalles de Recetas
- Modal con información completa
- Ingredientes con medidas exactas
- Instrucciones paso a paso
- Imagen de alta calidad

## 🌐 API Utilizada

El proyecto consume la API de [TheCocktailDB](https://www.thecocktaildb.com/api.php), que proporciona:

- Base de datos completa de cócteles y bebidas
- Búsqueda por ingredientes y categorías
- Información detallada de cada receta
- Imágenes de alta calidad

### Endpoints principales:
```javascript
// Obtener categorías
GET /list.php?c=list

// Buscar por ingrediente
GET /filter.php?i={ingredient}

// Buscar por categoría
GET /filter.php?c={category}

// Obtener detalles de receta
GET /lookup.php?i={id}
```

## 🤖 Integración con IA

El proyecto utiliza **OpenRouter** para acceder a modelos de IA avanzados:

- **Modelo**: Meta Llama 3.3 8B Instruct (gratuito)
- **Streaming**: Respuestas en tiempo real
- **Framework**: AI SDK para manejo de streams
- **Configuración**: Variable de entorno `VITE_OPENROUTER_KEY`

### Configuración de IA:
```javascript
// Configuración en lib/ai.ts
import { openrouter } from '@openrouter/ai-sdk-provider'

export const ai = openrouter({
  apiKey: import.meta.env.VITE_OPENROUTER_KEY
})
```

## ⚙️ Configuraciones de Desarrollo

### ESLint
El proyecto incluye configuración de ESLint para mantener la calidad del código:
- Reglas específicas para React y TypeScript
- Detección de hooks mal utilizados
- Validación de imports y exports

### Tailwind CSS
Configuración personalizada con:
- Paleta de colores optimizada
- Breakpoints responsivos
- Utilidades personalizadas

### TypeScript
- Configuración estricta para mayor seguridad
- Tipos inferidos desde esquemas Zod
- Intellisense completo en el IDE

## 📱 Características Responsivas

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Navegación adaptativa**: Menú hamburguesa en móviles
- **Grid responsivo**: Ajuste automático de columnas
- **Imágenes optimizadas**: Lazy loading y tamaños adaptativos

## 🚀 Optimizaciones de Rendimiento

- **Code Splitting**: Carga lazy de páginas
- **Memoización**: Componentes optimizados con React.memo
- **Gestión de estado eficiente**: Zustand con slices modulares
- **Validación de datos**: Esquemas Zod para datos seguros
- **Imágenes optimizadas**: Lazy loading automático
- **Streaming de IA**: Respuestas progresivas para mejor UX

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- [TheCocktailDB](https://www.thecocktaildb.com/) por proporcionar la API gratuita
- [Tailwind CSS](https://tailwindcss.com/) por el framework de CSS
- [React](https://reactjs.org/) por la biblioteca de UI
- [Vite](https://vitejs.dev/) por la herramienta de desarrollo
