"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { loadAnalytics } from "@/lib/analytics";

type CookieConsent = "granted" | "denied" | null;

const ConsentContext = createContext<{
  consent: CookieConsent;
  setConsent: (c: CookieConsent) => void;
}>({ consent: null, setConsent: () => {} });

const KEY = "kurth_cookie_consent";

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsentState] = useState<CookieConsent>(null);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY) as CookieConsent;
      setConsentState(v);
      if (v === "granted") {
        const gaId = process.env.NEXT_PUBLIC_GA_ID;
        if (gaId) loadAnalytics(gaId);
      }
    } catch {
      // ignore
    }
  }, []);

  const setConsent = (c: CookieConsent) => {
    setConsentState(c);
    try {
      if (c) localStorage.setItem(KEY, c);
    } catch {
      // ignore
    }
    if (c === "granted") {
      const gaId = process.env.NEXT_PUBLIC_GA_ID;
      if (gaId) loadAnalytics(gaId);
    }
  };

  return <ConsentContext.Provider value={{ consent, setConsent }}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  return useContext(ConsentContext);
}