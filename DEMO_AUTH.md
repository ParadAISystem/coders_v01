# 🎯 Guía Rápida - Probar Sistema de Autenticación Mock

## 🚀 Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

El servidor debería iniciar en `http://localhost:4321` (o similar).

## ✅ Funcionalidades para Probar

### 1. **Registro de Usuario**

1. Ve a: `http://localhost:4321/register`
2. Completa el formulario:
   - **Nombre**: Tu nombre
   - **Email**: cualquier@email.com (no necesita ser real)
   - **Contraseña**: mínimo 6 caracteres
   - **Confirmar contraseña**: igual que la anterior
3. Click en **"Crear Cuenta"**
4. Deberías ser redirigido automáticamente a `/profile`

### 2. **Iniciar Sesión**

1. Ve a: `http://localhost:4321/login`
2. Usa las credenciales que registraste:
   - **Email**: el que usaste en el registro
   - **Contraseña**: tu contraseña
3. Click en **"Iniciar Sesión"**
4. Deberías ver tu perfil

### 3. **Ver Perfil**

1. Si ya iniciaste sesión, ve a: `http://localhost:4321/profile`
2. Deberías ver:
   - Tu avatar (generado automáticamente)
   - Tu nombre
   - Tu email (solo lectura)
   - Formulario para editar tu perfil

### 4. **Editar Perfil**

1. En la página de perfil (`/profile`)
2. Cambia tu nombre
3. Opcionalmente, agrega una URL de avatar
4. Para cambiar contraseña (opcional):
   - Ingresa nueva contraseña
   - Confirma nueva contraseña
5. Click en **"Guardar Cambios"**
6. Deberías ver un mensaje de éxito verde

### 5. **Recuperar Contraseña**

1. Ve a: `http://localhost:4321/login`
2. Click en **"¿Olvidaste tu contraseña?"**
3. Ingresa un email
4. Click en **"Enviar instrucciones"**
5. Verás un mensaje de éxito (en el modo mock no se envía email real)
6. En la consola del navegador verás: `[Mock Auth] Email de recuperación enviado a: tu@email.com`

### 6. **Cerrar Sesión**

1. En la página de perfil, click en **"Cerrar Sesión"**
2. Deberías ser redirigido al home
3. Si intentas acceder a `/profile` nuevamente, serás redirigido a `/login`

## 🔍 Verificar Datos en el Navegador

### Abrir DevTools (F12)

#### **1. Ver localStorage:**

```javascript
// En la consola del navegador:
localStorage.getItem('mock-auth-session')
localStorage.getItem('mock-auth-users')
```

#### **2. Ver sesión actual:**

```javascript
JSON.parse(localStorage.getItem('mock-auth-session'))
```

#### **3. Ver todos los usuarios registrados:**

```javascript
JSON.parse(localStorage.getItem('mock-auth-users'))
```

#### **4. Limpiar datos (para empezar de nuevo):**

```javascript
localStorage.clear()
location.reload()
```

## 🧪 Casos de Prueba

### ✅ Validaciones que puedes probar:

1. **Registro con email duplicado**: Intenta registrarte dos veces con el mismo email
2. **Contraseñas que no coinciden**: Usa diferente contraseña en confirmación
3. **Contraseña muy corta**: Intenta usar menos de 6 caracteres
4. **Login con credenciales incorrectas**: Usa email o contraseña equivocados
5. **Campos vacíos**: Deja campos sin llenar
6. **Acceso sin autenticación**: Intenta ir a `/profile` sin iniciar sesión

## 📝 Notas Importantes

### 💡 Modo Simulación (Mock)

- Los datos se guardan en **localStorage** del navegador
- **NO se envían emails reales**
- Los datos se borran al limpiar el navegador
- La contraseña NO está encriptada (es solo para demostración)
- Las sesiones expiran en 7 días (simulado)

### 🔄 Para Producción

Cuando configures Supabase real:
1. Los datos estarán en una base de datos real
2. Se enviarán emails reales de verificación
3. Las contraseñas estarán encriptadas
4. Las sesiones serán multi-dispositivo
5. Tendrás recuperación de contraseña real

## 🐛 Solución de Problemas

### "No pasa nada al hacer click"

1. Abre la consola del navegador (F12)
2. Busca errores en rojo
3. Verifica que el servidor esté corriendo
4. Recarga la página (Ctrl+R o Cmd+R)

### "Cannot read properties of null"

1. Limpia localStorage: `localStorage.clear()`
2. Recarga la página

### "La sesión no persiste"

1. Verifica que las cookies estén habilitadas
2. No uses modo incógnito
3. Verifica que localStorage esté disponible

### "Redirige a login constantemente"

1. Verifica en la consola: `localStorage.getItem('mock-auth-session')`
2. Si es `null`, registra un usuario nuevo
3. Si existe pero falla, limpia localStorage y vuelve a registrarte

## 🎨 Páginas Disponibles

- `http://localhost:4321/` - Home
- `http://localhost:4321/login` - Iniciar sesión
- `http://localhost:4321/register` - Registro
- `http://localhost:4321/forgot-password` - Recuperar contraseña
- `http://localhost:4321/profile` - Perfil (requiere autenticación)

## 📊 Estructura de Datos Mock

### Sesión (en localStorage):

```json
{
  "user": {
    "id": "abc123",
    "email": "user@example.com",
    "name": "Usuario Test",
    "avatar_url": "https://...",
    "created_at": "2025-10-27T...",
    "updated_at": "2025-10-27T..."
  },
  "access_token": "mock-token-xyz",
  "refresh_token": "mock-token-abc",
  "expires_at": 1730000000000
}
```

### Usuario (en localStorage):

```json
{
  "user@example.com": {
    "email": "user@example.com",
    "password": "password123",
    "data": {
      "name": "Usuario Test",
      "avatar_url": "https://..."
    }
  }
}
```

## ✨ Listo para Probar

Ya puedes probar todo el sistema de autenticación. ¡Disfruta explorando!

Para migrar a Supabase real, consulta: `src/features/auth/README.md`
