// Mock de Supabase Auth - Simula la API de Supabase usando localStorage
// NOTA: Reemplazar con Supabase real cuando esté configurado

import type { 
  User, 
  Session, 
  AuthResponse, 
  SignUpCredentials, 
  SignInCredentials,
  UpdateUserAttributes,
  AuthChangeCallback
} from './types';

const STORAGE_KEY = 'mock-auth-session';
const USERS_KEY = 'mock-auth-users';

// Verificar si estamos en el navegador
const isBrowser = typeof window !== 'undefined';

// Simular base de datos de usuarios en localStorage
function getUsers(): Record<string, { email: string; password: string; data: any }> {
  if (!isBrowser) return {};
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : {};
}

function saveUsers(users: Record<string, { email: string; password: string; data: any }>) {
  if (!isBrowser) return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function generateToken(): string {
  return 'mock-token-' + Math.random().toString(36).substring(2);
}

class MockAuthClient {
  private subscribers: Set<AuthChangeCallback> = new Set();

  // Obtener sesión actual
  async getSession(): Promise<{ data: { session: Session | null }; error: null }> {
    if (!isBrowser) {
      return { data: { session: null }, error: null };
    }

    const sessionStr = localStorage.getItem(STORAGE_KEY);
    if (!sessionStr) {
      return { data: { session: null }, error: null };
    }

    try {
      const session: Session = JSON.parse(sessionStr);
      
      // Verificar si la sesión expiró
      if (session.expires_at < Date.now()) {
        localStorage.removeItem(STORAGE_KEY);
        return { data: { session: null }, error: null };
      }

      return { data: { session }, error: null };
    } catch {
      return { data: { session: null }, error: null };
    }
  }

  // Obtener usuario actual
  async getUser(): Promise<{ data: { user: User | null }; error: null }> {
    const { data } = await this.getSession();
    return { data: { user: data.session?.user || null }, error: null };
  }

  // Registro
  async signUp(credentials: SignUpCredentials): Promise<AuthResponse> {
    const { email, password, options } = credentials;
    
    // Validaciones básicas
    if (!email || !password) {
      return {
        data: { user: null, session: null },
        error: { message: 'Email y contraseña son requeridos' }
      };
    }

    if (password.length < 6) {
      return {
        data: { user: null, session: null },
        error: { message: 'La contraseña debe tener al menos 6 caracteres' }
      };
    }

    const users = getUsers();
    
    // Verificar si el usuario ya existe
    if (users[email]) {
      return {
        data: { user: null, session: null },
        error: { message: 'Este email ya está registrado' }
      };
    }

    // Crear nuevo usuario
    const userId = generateId();
    const now = new Date().toISOString();
    
    const user: User = {
      id: userId,
      email,
      name: options?.data?.name,
      avatar_url: options?.data?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=random`,
      created_at: now,
      updated_at: now
    };

    // Guardar usuario
    users[email] = {
      email,
      password, // En producción esto estaría hasheado
      data: options?.data || {}
    };
    saveUsers(users);

    // Crear sesión
    const session: Session = {
      user,
      access_token: generateToken(),
      refresh_token: generateToken(),
      expires_at: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 días
    };

    if (isBrowser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }
    this.notifySubscribers('SIGNED_IN', session);

    return {
      data: { user, session },
      error: null
    };
  }

  // Login
  async signInWithPassword(credentials: SignInCredentials): Promise<AuthResponse> {
    const { email, password } = credentials;

    if (!email || !password) {
      return {
        data: { user: null, session: null },
        error: { message: 'Email y contraseña son requeridos' }
      };
    }

    const users = getUsers();
    const userRecord = users[email];

    if (!userRecord || userRecord.password !== password) {
      return {
        data: { user: null, session: null },
        error: { message: 'Email o contraseña incorrectos' }
      };
    }

    // Crear usuario y sesión
    const user: User = {
      id: generateId(),
      email,
      name: userRecord.data?.name,
      avatar_url: userRecord.data?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=random`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    const session: Session = {
      user,
      access_token: generateToken(),
      refresh_token: generateToken(),
      expires_at: Date.now() + (7 * 24 * 60 * 60 * 1000)
    };

    if (isBrowser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    }
    this.notifySubscribers('SIGNED_IN', session);

    return {
      data: { user, session },
      error: null
    };
  }

  // Logout
  async signOut(): Promise<{ error: null }> {
    if (isBrowser) {
      localStorage.removeItem(STORAGE_KEY);
    }
    this.notifySubscribers('SIGNED_OUT', null);
    return { error: null };
  }

  // Recuperar contraseña
  async resetPasswordForEmail(email: string): Promise<{ data: {}; error: null }> {
    // Simular envío de email
    console.log(`[Mock Auth] Email de recuperación enviado a: ${email}`);
    
    // En una implementación real, Supabase enviaría un email
    // Por ahora solo simulamos que funcionó
    return { data: {}, error: null };
  }

  // Actualizar usuario
  async updateUser(attributes: UpdateUserAttributes): Promise<AuthResponse> {
    const { data: sessionData } = await this.getSession();
    const session = sessionData.session;

    if (!session) {
      return {
        data: { user: null, session: null },
        error: { message: 'No hay sesión activa' }
      };
    }

    const users = getUsers();
    const userRecord = users[session.user.email];

    if (!userRecord) {
      return {
        data: { user: null, session: null },
        error: { message: 'Usuario no encontrado' }
      };
    }

    // Actualizar datos
    if (attributes.password) {
      userRecord.password = attributes.password;
    }

    if (attributes.data) {
      userRecord.data = { ...userRecord.data, ...attributes.data };
    }

    saveUsers(users);

    // Actualizar sesión
    const updatedUser: User = {
      ...session.user,
      name: attributes.data?.name || session.user.name,
      avatar_url: attributes.data?.avatar_url || session.user.avatar_url,
      updated_at: new Date().toISOString()
    };

    const updatedSession: Session = {
      ...session,
      user: updatedUser
    };

    if (isBrowser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSession));
    }
    this.notifySubscribers('USER_UPDATED', updatedSession);

    return {
      data: { user: updatedUser, session: updatedSession },
      error: null
    };
  }

  // Suscribirse a cambios de auth
  onAuthStateChange(callback: AuthChangeCallback): { data: { subscription: { unsubscribe: () => void } } } {
    this.subscribers.add(callback);
    
    // Notificar estado inicial
    this.getSession().then(({ data }) => {
      if (data.session) {
        callback('SIGNED_IN', data.session);
      }
    });

    return {
      data: {
        subscription: {
          unsubscribe: () => {
            this.subscribers.delete(callback);
          }
        }
      }
    };
  }

  private notifySubscribers(event: any, session: Session | null) {
    this.subscribers.forEach(callback => {
      callback(event, session);
    });
  }
}

// Exportar instancia única
export const mockAuth = new MockAuthClient();

// TODO: Reemplazar con Supabase real
// import { createClient } from '@supabase/supabase-js'
// export const supabaseAuth = createClient(url, key).auth
