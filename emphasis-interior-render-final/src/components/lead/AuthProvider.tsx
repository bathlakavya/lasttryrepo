"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { api } from "@/lib/api";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase";
import type { AuthUser, Lead } from "@/lib/types";
import { getStoredUtm } from "@/lib/utils";

interface AuthContextValue {
  session: Session | null;
  accessToken: string | null;
  user: AuthUser | null;
  lead: Lead | null;
  loading: boolean;
  configured: boolean;
  signInWithGoogle: (redirectPath?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  authModalOpen: boolean;
  authModalReason: string;
  openAuthModal: (reason?: string, projectSlug?: string) => void;
  closeAuthModal: () => void;
  pendingProjectSlug?: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalReason, setAuthModalReason] = useState(
    "Sign in to unlock full project details, estimates, and consultation booking."
  );
  const [pendingProjectSlug, setPendingProjectSlug] = useState<string | undefined>();

  const loadBackendProfile = useCallback(async (token: string) => {
    try {
      const data = await api.getMe(token);
      setUser(data.user);
      setLead(data.lead);
    } catch {
      // Backend might be offline during static preview; fall back gracefully
      setUser(null);
      setLead(null);
    }
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      if (data.session?.access_token) {
        loadBackendProfile(data.session.access_token).finally(() => {
          if (mounted) setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.access_token) {
        loadBackendProfile(nextSession.access_token);
      } else {
        setUser(null);
        setLead(null);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [loadBackendProfile]);

  const signInWithGoogle = useCallback(async (redirectPath?: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      throw new Error(
        "Google Sign-In requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
      );
    }
    getStoredUtm();
    const next = redirectPath || (typeof window !== "undefined" ? window.location.pathname : "/");
    const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setLead(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (session?.access_token) {
      await loadBackendProfile(session.access_token);
    }
  }, [session, loadBackendProfile]);

  const openAuthModal = useCallback((reason?: string, projectSlug?: string) => {
    if (reason) setAuthModalReason(reason);
    setPendingProjectSlug(projectSlug);
    setAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      accessToken: session?.access_token ?? null,
      user,
      lead,
      loading,
      configured: isSupabaseConfigured,
      signInWithGoogle,
      signOut,
      refreshProfile,
      authModalOpen,
      authModalReason,
      openAuthModal,
      closeAuthModal,
      pendingProjectSlug,
    }),
    [
      session,
      user,
      lead,
      loading,
      signInWithGoogle,
      signOut,
      refreshProfile,
      authModalOpen,
      authModalReason,
      openAuthModal,
      closeAuthModal,
      pendingProjectSlug,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
