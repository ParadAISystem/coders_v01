# Guía de Contribución - Coders & Co.

Esta guía te ayudará a entender el proceso de desarrollo y las convenciones del proyecto.

## 🌳 Flujo de Trabajo con Git

### Estructura de Ramas

- `main` - Rama principal, siempre debe estar estable
- `develop` - Rama de desarrollo activo
- `feature/*` - Nuevas funcionalidades
- `fix/*` - Correcciones de bugs
- `hotfix/*` - Correcciones urgentes en producción

### Nomenclatura de Ramas

```
feature/modulo-nombre-funcionalidad
fix/modulo-descripcion-bug
hotfix/descripcion-urgente
```

Ejemplos:
- `feature/recursos-filtros-avanzados`
- `fix/calendario-error-fechas`
- `hotfix/auth-session-timeout`

### Proceso de Contribución

1. **Crea una rama desde `develop`**:
   ```bash
   git checkout develop
   git pull origin develop
   git checkout -b feature/mi-funcionalidad
   ```

2. **Realiza tus cambios**:
   - Escribe código limpio y bien documentado
   - Sigue las convenciones del proyecto
   - Añade tests si es necesario

3. **Commits significativos**:
   ```bash
   git add .
   git commit -m "feat(recursos): añadir filtros por categoría
   
   - Implementar componente ResourceFilters
   - Añadir lógica de filtrado
   - Actualizar UI con nuevos filtros
   
   Co-authored-by: factory-droid[bot] <138933559+factory-droid[bot]@users.noreply.github.com>"
   ```

4. **Push y Pull Request**:
   ```bash
   git push origin feature/mi-funcionalidad
   ```
   
   Luego crea un Pull Request en GitHub hacia `develop`.

## 📝 Convenciones de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(alcance): descripción corta

[cuerpo opcional con más detalles]

[footer opcional: refs, breaking changes, etc.]
```

### Tipos de Commit

- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Formato, estilos (no afecta lógica)
- `refactor`: Refactorización de código
- `perf`: Mejoras de rendimiento
- `test`: Añadir o actualizar tests
- `chore`: Tareas de mantenimiento, configuración

### Ejemplos

```bash
feat(auth): implementar login con Supabase
fix(calendario): corregir error en cálculo de fechas
docs(readme): actualizar instrucciones de instalación
style(ui): ajustar espaciado en cards
refactor(api): simplificar llamadas a Supabase
```

## 🎨 Convenciones de Código

### TypeScript

- Usa tipos explícitos siempre que sea posible
- Evita `any`, prefiere `unknown` o tipos específicos
- Exporta interfaces con `export interface`

```typescript
// ✅ Correcto
export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

function getUser(id: string): Promise<UserProfile> {
  // ...
}

// ❌ Incorrecto
function getUser(id: any): any {
  // ...
}
```

### Componentes React

- Usa functional components con hooks
- Props con interfaces tipadas
- Exporta componente con nombre

```tsx
// ✅ Correcto
export interface ButtonProps {
  variant: 'primary' | 'secondary';
  onClick: () => void;
  children: ReactNode;
}

export function Button({ variant, onClick, children }: ButtonProps) {
  return <button onClick={onClick}>{children}</button>;
}

// ❌ Incorrecto
export default ({ variant, onClick, children }) => {
  return <button onClick={onClick}>{children}</button>;
};
```

### Componentes Astro

- Props tipados en el frontmatter
- Usa slots para contenido flexible
- Estilos scoped cuando sea necesario

```astro
---
interface Props {
  title: string;
  description?: string;
}

const { title, description } = Astro.props;
---

<section>
  <h2>{title}</h2>
  {description && <p>{description}</p>}
  <slot />
</section>
```

### Estilos con Tailwind

- Usa utility classes de Tailwind
- Para estilos complejos, usa el helper `cn()`
- Respeta los tokens de diseño (custom properties)

```tsx
// ✅ Correcto
<button
  className={cn(
    'px-4 py-2 rounded-lg transition-colors',
    variant === 'primary' && 'bg-[var(--color-primary)] text-white',
    variant === 'secondary' && 'bg-[var(--color-secondary)] text-white'
  )}
>
  {children}
</button>

// ❌ Incorrecto
<button style={{ backgroundColor: '#9B23EA', padding: '8px 16px' }}>
  {children}
</button>
```

## 📂 Organización de Archivos

### Nomenclatura

- **Componentes React**: `PascalCase.tsx` (ej: `Button.tsx`)
- **Componentes Astro**: `PascalCase.astro` (ej: `Footer.astro`)
- **Utilidades**: `camelCase.ts` (ej: `formatDate.ts`)
- **Páginas**: `kebab-case.astro` (ej: `forgot-password.astro`)

### Estructura de Features

```
src/features/recursos/
├── components/         # Componentes específicos del feature
│   ├── ResourceCard.tsx
│   └── ResourceFilters.tsx
├── hooks/             # Hooks personalizados
│   └── useResourceFilters.ts
└── types.ts           # Tipos específicos del feature
```

## ✅ Pull Request Checklist

Antes de crear un PR, verifica:

- [ ] El código compila sin errores (`pnpm build`)
- [ ] Los estilos son consistentes con el design system
- [ ] Los componentes son responsivos
- [ ] Funciona en Chrome, Firefox y Safari
- [ ] No hay warnings de ESLint
- [ ] El código está bien comentado (solo donde sea necesario)
- [ ] Has probado la funcionalidad manualmente
- [ ] La rama está actualizada con `develop`

## 🔍 Revisión de Código

### Como Autor

- Describe claramente los cambios en la descripción del PR
- Añade screenshots o videos si hay cambios visuales
- Responde a los comentarios de forma constructiva

### Como Revisor

- Revisa la lógica, no solo el estilo
- Prueba el código localmente si es posible
- Sé constructivo y respetuoso en tus comentarios
- Aprueba solo si estás seguro de que está listo

## 🐛 Reportar Bugs

Usa la plantilla de issues de GitHub e incluye:

1. **Descripción clara** del problema
2. **Pasos para reproducir**
3. **Comportamiento esperado** vs **comportamiento actual**
4. **Screenshots** o videos si aplica
5. **Entorno** (navegador, OS, versión)

## 💡 Proponer Nuevas Funcionalidades

Antes de implementar una nueva funcionalidad:

1. Crea un issue describiendo la propuesta
2. Espera feedback del equipo
3. Si es aprobada, asígnatela y comienza el desarrollo
4. Mantén al equipo actualizado sobre el progreso

## 📞 Comunicación

- **Daily async**: Actualiza tu progreso, planes y bloqueos
- **#decisiones**: Documenta decisiones técnicas importantes
- **Dudas**: Pregunta en el canal de desarrollo o crea un issue

## 🎯 Principios de Desarrollo

1. **Simplicidad**: Prefiere soluciones simples y claras
2. **Consistencia**: Sigue los patrones existentes
3. **Performance**: Considera el impacto en rendimiento
4. **Accesibilidad**: Usa HTML semántico y atributos ARIA
5. **Responsive**: Mobile-first design
6. **SEO**: Metadatos apropiados en cada página

## 📚 Recursos Útiles

- [Astro Best Practices](https://docs.astro.build/en/concepts/why-astro/)
- [React Patterns](https://react.dev/learn/thinking-in-react)
- [Tailwind Best Practices](https://tailwindcss.com/docs/reusing-styles)
- [Supabase Client Library](https://supabase.com/docs/reference/javascript/introduction)

---

¿Preguntas? Contacta al equipo en Discord o abre un issue de discusión.

**¡Feliz coding! 🚀**
