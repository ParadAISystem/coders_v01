# Módulo de Autenticación - Modo Mock

Este módulo está configurado en **modo simulación** usando localStorage. Todos los componentes están listos para migrar a Supabase real.

## 📁 Estructura

```
auth/
├── types.ts                    # Tipos compatibles con Supabase
├── mockAuth.ts                 # Cliente mock (REEMPLAZAR)
├── hooks/
│   └── useAuth.ts             # Hook principal
├── components/
│   ├── LoginForm.tsx          # Formulario de login
│   ├── RegisterForm.tsx       # Formulario de registro
│   ├── ForgotPasswordForm.tsx # Recuperar contraseña
│   ├── ProfileForm.tsx        # Editar perfil
│   └── SignOutButton.tsx      # Botón de cerrar sesión
└── README.md                  # Este archivo
```

## 🎯 Funcionalidades Implementadas

### ✅ Mock Auth (Actual)
- ✅ Registro de usuarios (localStorage)
- ✅ Login con email/contraseña
- ✅ Recuperación de contraseña (simulada)
- ✅ Actualización de perfil
- ✅ Cierre de sesión
- ✅ Persistencia de sesión (7 días)
- ✅ Hook `useAuth` con estado reactivo
- ✅ Middleware básico

### 🔄 Listo para Supabase
- ✅ API compatible con Supabase Auth
- ✅ Tipos idénticos
- ✅ Mismas funciones y respuestas
- ✅ Fácil migración (cambiar 1 archivo)

## 🚀 Migración a Supabase Real

### Paso 1: Instalar Dependencias

```bash
npm install @supabase/supabase-js @supabase/ssr
```

### Paso 2: Configurar Variables de Entorno

Crear/editar `.env`:

```env
PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
```

### Paso 3: Reemplazar Mock con Supabase

**Archivo: `src/lib/supabase.ts`** (ya existe, actualizar si es necesario)

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Paso 4: Actualizar Hook useAuth

**Archivo: `src/features/auth/hooks/useAuth.ts`**

```typescript
// ANTES (Mock):
import { mockAuth } from '../mockAuth';

// DESPUÉS (Supabase):
import { supabase } from '../../../lib/supabase';

// Cambiar todas las referencias de mockAuth por supabase.auth
// Ejemplo:
// mockAuth.signInWithPassword() → supabase.auth.signInWithPassword()
// mockAuth.signUp() → supabase.auth.signUp()
// etc.
```

### Paso 5: Actualizar Middleware

**Archivo: `src/middleware.ts`**

Ya tiene comentarios con el código necesario. Descomentar y usar:

```typescript
import { createServerClient } from '@supabase/ssr';

export function createServerSupabaseClient(context) {
  return createServerClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get(key) {
          return context.cookies.get(key)?.value;
        },
        set(key, value, options) {
          context.cookies.set(key, value, options);
        },
        remove(key, options) {
          context.cookies.delete(key, options);
        },
      },
    }
  );
}
```

### Paso 6: Configurar Base de Datos (Supabase Dashboard)

1. Ir a Authentication → Users
2. Configurar Email templates
3. Opcional: Habilitar providers sociales (Google, GitHub, etc.)

### Paso 7: Testing

```bash
# Eliminar datos de localStorage
localStorage.clear()

# Probar registro
# Probar login
# Verificar email de confirmación
# Probar recuperación de contraseña
```

## 🔧 Diferencias Mock vs Supabase

| Característica | Mock | Supabase |
|----------------|------|----------|
| **Almacenamiento** | localStorage | Base de datos PostgreSQL |
| **Sesiones** | localStorage | Cookies seguras + JWT |
| **Emails** | Console.log | Emails reales |
| **Persistencia** | Solo navegador | Multi-dispositivo |
| **Seguridad** | Sin encriptación | Encriptación completa |
| **Recuperación** | Simulada | Email real |
| **Expiración** | 7 días fijos | Configurable |

## 📝 Notas

1. **localStorage vs Cookies**: El mock usa localStorage para simplicidad. Supabase usa cookies HTTP-only para mayor seguridad.

2. **Emails**: El mock solo simula el envío. Supabase enviará emails reales que debes configurar.

3. **Validación**: El mock tiene validaciones básicas. Supabase tiene validaciones más robustas.

4. **Metadata**: Ambos soportan metadata de usuario (nombre, avatar, etc).

5. **Testing**: Los usuarios mock se pueden crear con cualquier email. Supabase requiere emails válidos (o deshabilitar confirmación).

## 🎨 UI Componentes

Todos los componentes de UI están completos y NO requieren cambios:
- ✅ LoginForm - Funcionará sin cambios
- ✅ RegisterForm - Funcionará sin cambios  
- ✅ ForgotPasswordForm - Funcionará sin cambios
- ✅ ProfileForm - Funcionará sin cambios
- ✅ SignOutButton - Funcionará sin cambios

## 🐛 Troubleshooting

### Error: "Invalid API key"
- Verificar `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` en `.env`
- Reiniciar dev server después de cambiar `.env`

### Emails no se envían
- Verificar configuración de email en Supabase Dashboard
- En desarrollo, verificar la bandeja de spam
- Usar Supabase Inbucket en desarrollo

### Sesión no persiste
- Verificar que las cookies estén habilitadas
- Verificar configuración de dominio en Supabase
- En desarrollo local, usar `localhost` no `127.0.0.1`

## 📚 Recursos

- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [Supabase Auth with Astro](https://supabase.com/docs/guides/auth/server-side/astro)
- [Supabase SSR Package](https://supabase.com/docs/guides/auth/server-side-rendering)

## ✨ Siguientes Pasos

Una vez configurado Supabase:

1. ✅ Eliminar `mockAuth.ts`
2. ✅ Actualizar `useAuth.ts`
3. ✅ Activar middleware
4. ✅ Configurar email templates
5. ✅ Testing completo
6. ✅ Deploy a producción
