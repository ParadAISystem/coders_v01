# Coders & Co. - Portal de Comunidad

Portal web de la comunidad Coders & Co., construido con Astro, React, Tailwind CSS y Supabase.

## 🚀 Stack Tecnológico

- **Framework**: [Astro](https://astro.build) v5 - Framework web moderno con arquitectura de islas
- **UI Interactiva**: [React](https://react.dev) v19 - Componentes interactivos
- **Estilos**: [Tailwind CSS](https://tailwindcss.com) v4 - Framework CSS utility-first
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/) - Animaciones fluidas
- **Backend**: [Supabase](https://supabase.com) - Backend-as-a-Service (BaaS)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org) - Type safety

## 📁 Estructura del Proyecto

```
Coders_V01/
├── src/
│   ├── components/       # Componentes reutilizables
│   │   ├── ui/          # Componentes UI base (React)
│   │   ├── Header.tsx   # Header cilíndrico con scroll
│   │   └── Footer.astro # Footer del sitio
│   ├── features/        # Módulos por funcionalidad
│   ├── layouts/         # Plantillas de página (Astro)
│   │   ├── BaseLayout.astro
│   │   └── PageLayout.astro
│   ├── lib/             # Utilidades y configuración
│   │   ├── supabase.ts  # Cliente de Supabase
│   │   └── utils.ts     # Funciones de utilidad
│   ├── pages/           # Rutas del sitio
│   ├── styles/          # Estilos globales y tokens
│   │   ├── global.css   # Estilos base y tema
│   │   └── tokens.ts    # Design tokens
│   └── types/           # Tipos de TypeScript
├── public/              # Archivos estáticos
└── docs/                # Documentación del proyecto
```

## 🎨 Sistema de Diseño

### Paleta de Colores (Dark Mode)

- **Base**: `#010003` (fondo) / `#333335` (superficie)
- **Texto**: `#FFFFFF` (primario) / `#C7C7C7` (secundario)
- **Brand**: `#9B23EA` (púrpura) / `#FB3DFF` (magenta) / `#FF2164` (rojo/rosa)
- **Acento**: `#5F72BD` (azul apagado)

### Tipografía

- **Títulos**: Lato (Black/Regular)
- **Cuerpo**: Roboto (Light/Regular/Medium)

### Componentes UI Base

- `Button` - Variantes: primary, secondary, outline, ghost
- `Input` - Input con validación y estados de error
- `Card` - Card con header, content y footer
- `Badge` - Etiquetas de categorías
- `Modal` - Modal con animaciones
- `Spinner` - Loading spinner

## 🛠️ Configuración Inicial

### Prerrequisitos

- Node.js 18+ o superior
- pnpm (recomendado) o npm

### Instalación

1. Clona el repositorio:

```bash
git clone <repository-url>
cd Coders_V01
```

2. Instala las dependencias:

```bash
pnpm install
```

3. Configura las variables de entorno:

```bash
cp .env.example .env
```

Edita `.env` y añade tus credenciales de Supabase:

```env
PUBLIC_SUPABASE_URL=tu_url_de_supabase
PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
```

4. Inicia el servidor de desarrollo:

```bash
pnpm dev
```

El sitio estará disponible en `http://localhost:4321`

## 📝 Scripts Disponibles

- `pnpm dev` - Inicia el servidor de desarrollo
- `pnpm build` - Construye el sitio para producción
- `pnpm preview` - Vista previa del build de producción
- `pnpm astro` - CLI de Astro

## 🏗️ Desarrollo

### Creando Componentes

#### Componentes React (Interactivos)

Para componentes que requieren interactividad (estado, eventos):

```tsx
// src/components/ui/MyComponent.tsx
import { useState } from 'react';
import { cn } from '../../lib/utils';

export function MyComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

Úsalo en páginas Astro con la directiva `client:*`:

```astro
---
import { MyComponent } from '../components/ui/MyComponent';
---

<MyComponent client:load />
```

#### Componentes Astro (Estáticos)

Para componentes sin interactividad:

```astro
---
// src/components/MySection.astro
const { title } = Astro.props;
---

<section>
  <h2>{title}</h2>
  <slot />
</section>
```

### Directivas de Cliente

- `client:load` - Carga inmediata
- `client:idle` - Carga cuando el navegador está inactivo
- `client:visible` - Carga cuando es visible
- `client:only="react"` - Solo renderiza en el cliente

### Acceso a Supabase

```typescript
import { supabase } from '../lib/supabase';

// En el frontmatter de Astro (server-side)
const { data, error } = await supabase
  .from('tabla')
  .select('*');

// En componentes React (client-side)
const { data, error } = await supabase
  .from('tabla')
  .select('*');
```

## 🚢 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Despliega

### Netlify

1. Conecta tu repositorio a Netlify
2. Build command: `pnpm build`
3. Publish directory: `dist`

## 📚 Recursos Adicionales

- [Documentación de Astro](https://docs.astro.build)
- [Documentación de React](https://react.dev)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de Framer Motion](https://www.framer.com/motion/)

## 🤝 Contribución

Consulta [CONTRIBUTING.md](./CONTRIBUTING.md) para conocer las guías de contribución.

## 📄 Licencia

Este proyecto es privado y pertenece a Coders & Co.

---

**Desarrollado con ❤️ por Coders & Co.**
