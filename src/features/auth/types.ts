// Types para Auth - Compatibles con Supabase Auth
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Session {
  user: User;
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export interface AuthError {
  message: string;
  status?: number;
}

export interface AuthResponse {
  data: {
    user: User | null;
    session: Session | null;
  };
  error: AuthError | null;
}

export interface SignUpCredentials {
  email: string;
  password: string;
  options?: {
    data?: {
      name?: string;
      avatar_url?: string;
    };
  };
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface UpdateUserAttributes {
  email?: string;
  password?: string;
  data?: {
    name?: string;
    avatar_url?: string;
  };
}

export type AuthChangeEvent = 
  | 'SIGNED_IN' 
  | 'SIGNED_OUT' 
  | 'TOKEN_REFRESHED' 
  | 'USER_UPDATED';

export interface AuthChangeCallback {
  (event: AuthChangeEvent, session: Session | null): void;
}
