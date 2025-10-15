# 🍹 Bebidas & Recetas

Una aplicación web moderna para buscar y gestionar recetas de cócteles y bebidas, construida con React, TypeScript y Vite.

## 📋 Descripción

Esta aplicación permite a los usuarios buscar recetas de cócteles por ingredientes y categorías, ver detalles completos de cada receta, y guardar sus favoritos. Utiliza la API pública de [TheCocktailDB](https://www.thecocktaildb.com/) para obtener información actualizada sobre miles de recetas de bebidas.

## 🌐 Demo en Vivo

🚀 **[Ver Aplicación en Vivo](https://thunderous-puffpuff-1722fb.netlify.app/)**

Prueba la aplicación directamente en tu navegador sin necesidad de instalación.

## ✨ Características

- 🔍 **Búsqueda avanzada**: Busca recetas por ingredientes y categorías
- 📱 **Diseño responsivo**: Optimizado para dispositivos móviles y desktop
- ⭐ **Sistema de favoritos**: Guarda tus recetas preferidas localmente
- 🎨 **Interfaz moderna**: Diseño atractivo con Tailwind CSS
- 🚀 **Rendimiento optimizado**: Lazy loading y code splitting
- 🔔 **Notificaciones**: Feedback visual para las acciones del usuario
- 📦 **Gestión de estado**: Estado global con Zustand
- 🛡️ **Validación de datos**: Esquemas seguros con Zod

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

4. **Abre tu navegador**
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
│   ├── Header.tsx      # Cabecera con navegación y búsqueda
│   ├── Modal.tsx       # Modal para detalles de recetas
│   └── Notification.tsx # Sistema de notificaciones
├── layouts/
│   └── Layout.tsx      # Layout principal de la aplicación
├── router/
│   └── router.tsx      # Configuración de rutas
├── schemas/
│   └── recipes-schema.ts # Esquemas de validación con Zod
├── services/
│   └── RecipeService.ts # Servicios para la API
├── stores/             # Gestión de estado con Zustand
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

### Gestión de Favoritos
- Agregar/quitar recetas de favoritos
- Persistencia local de favoritos
- Página dedicada para ver favoritos guardados

### Detalles de Recetas
- Modal con información completa de la receta
- Lista de ingredientes con medidas
- Instrucciones paso a paso
- Imagen de la bebida

## 🌐 API Utilizada

La aplicación consume la API gratuita de [TheCocktailDB](https://www.thecocktaildb.com/api.php):

- **Categorías**: `GET /api/json/v1/1/list.php?c=list`
- **Búsqueda**: `GET /api/json/v1/1/filter.php?c={category}&i={ingredient}`
- **Detalles**: `GET /api/json/v1/1/lookup.php?i={id}`

## 🔧 Configuración de Desarrollo

### ESLint
El proyecto incluye configuración de ESLint con reglas específicas para React y TypeScript.

### Tailwind CSS
Configurado con la versión 4 usando el plugin de Vite para un desarrollo más rápido.

### TypeScript
Configuración estricta con múltiples archivos de configuración:
- `tsconfig.json` - Configuración base
- `tsconfig.app.json` - Configuración para la aplicación
- `tsconfig.node.json` - Configuración para Node.js

## 📱 Características Responsivas

- **Mobile First**: Diseño optimizado para móviles
- **Grid Responsivo**: 
  - 2 columnas en móvil
  - 3 columnas en tablet (md)
  - 4 columnas en desktop grande (2xl)
- **Navegación adaptativa**: Header que se adapta al tamaño de pantalla

## 🚀 Optimizaciones de Rendimiento

- **Lazy Loading**: Carga diferida de componentes de página
- **Code Splitting**: División automática del código
- **Memoización**: Uso de `useMemo` para cálculos costosos
- **Suspense**: Manejo de estados de carga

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
