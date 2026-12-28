"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { api } from "@/lib/api";
import { getStoredUtm } from "@/lib/utils";

function AuthCallbackInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("Completing secure Google sign-in...");

  useEffect(() => {
    const run = async () => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setMessage("Supabase is not configured.");
        return;
      }
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (token) {
        try {
          const utm = getStoredUtm();
          await api.syncGoogleLead(token, { consent_given: false, ...utm });
        } catch {
          // Non-fatal; user can complete profile inside modal
        }
      }
      const next = params.get("next") || "/";
      router.replace(next.startsWith("/") ? next : "/");
    };
    run();
  }, [router, params]);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center bg-charcoal px-6 text-center">
      <div className="h-px w-20 bg-gold animate-pulse mb-5" />
      <p className="text-xs uppercase tracking-[0.24em] text-ivory-muted">{message}</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[75vh] flex items-center justify-center bg-charcoal text-xs uppercase tracking-[0.24em] text-ivory-dim">
          Completing sign-in...
        </div>
      }
    >
      <AuthCallbackInner />
    </Suspense>
  );
}
