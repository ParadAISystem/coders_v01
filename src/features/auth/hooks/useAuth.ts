import { useState, useEffect } from 'react';
import { mockAuth } from '../mockAuth';
import type { User, Session } from '../types';

// TODO: Cuando Supabase esté configurado, cambiar mockAuth por:
// import { supabase } from '../../../lib/supabase';

export interface UseAuthReturn {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, metadata?: any) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateUser: (data: any) => Promise<{ error: any }>;
  resetPassword: (email: string) => Promise<{ error: any }>;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Obtener sesión inicial
    mockAuth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user || null);
      setLoading(false);
    });

    // Suscribirse a cambios de auth
    const { data: { subscription } } = mockAuth.onAuthStateChange((event, session) => {
      console.log('[useAuth] Auth state changed:', event);
      setSession(session);
      setUser(session?.user || null);
      setLoading(false);
    });

    // Cleanup
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Sign in
  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await mockAuth.signInWithPassword({ email, password });
      
      if (error) {
        return { error };
      }

      setUser(data.user);
      setSession(data.session);
      return { error: null };
    } finally {
      setLoading(false);
    }
  };

  // Sign up
  const signUp = async (email: string, password: string, metadata?: any) => {
    setLoading(true);
    try {
      const { data, error } = await mockAuth.signUp({
        email,
        password,
        options: { data: metadata }
      });

      if (error) {
        return { error };
      }

      setUser(data.user);
      setSession(data.session);
      return { error: null };
    } finally {
      setLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    setLoading(true);
    try {
      await mockAuth.signOut();
      setUser(null);
      setSession(null);
    } finally {
      setLoading(false);
    }
  };

  // Update user
  const updateUser = async (attributes: any) => {
    setLoading(true);
    try {
      const { data, error } = await mockAuth.updateUser(attributes);

      if (error) {
        return { error };
      }

      setUser(data.user);
      setSession(data.session);
      return { error: null };
    } finally {
      setLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    try {
      const { error } = await mockAuth.resetPasswordForEmail(email);
      return { error };
    } catch (error: any) {
      return { error: { message: error.message } };
    }
  };

  return {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    updateUser,
    resetPassword
  };
}
