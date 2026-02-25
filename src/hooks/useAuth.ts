import { useState, useEffect } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

declare const __DEV_BYPASS_AUTH__: boolean;

interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string;
  updated_at: string;
}

const DEV_USER = {
  id: 'dev-user-id',
  email: 'dev@vectano.de',
  app_metadata: {},
  user_metadata: {},
  aud: 'authenticated',
  created_at: new Date().toISOString(),
} as unknown as User;

const DEV_PROFILE: UserProfile = {
  id: 'dev-user-id',
  email: 'dev@vectano.de',
  role: 'admin',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(__DEV_BYPASS_AUTH__ ? DEV_USER : null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(__DEV_BYPASS_AUTH__ ? DEV_PROFILE : null);
  const [loading, setLoading] = useState(!__DEV_BYPASS_AUTH__);

  useEffect(() => {
    if (__DEV_BYPASS_AUTH__) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          setTimeout(() => {
            fetchUserProfile(session.user.id);
          }, 0);
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchUserProfile(session.user.id);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error("Error fetching profile:", error);
        return;
      }

      setProfile(data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const signOut = async () => {
    if (__DEV_BYPASS_AUTH__) return;
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error);
    }
  };

  const createUser = async (email: string, password: string) => {
    if (profile?.role !== 'admin') {
      throw new Error('Nur Admins können neue Nutzer anlegen');
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    return { data, error };
  };

  return {
    user,
    session,
    profile,
    loading,
    signOut,
    createUser,
    isAuthenticated: !!user,
    isAdmin: __DEV_BYPASS_AUTH__ ? true : profile?.role === 'admin',
  };
};
