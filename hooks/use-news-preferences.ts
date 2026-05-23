"use client";

import { useEffect, useState } from "react";

export type NewsScope = "country" | "international" | "all";

const scopeKey = "pulsewire.newsScope";
const countryKey = "pulsewire.countryCode";

export function useNewsPreferences() {
  const [scope, setScopeState] = useState<NewsScope>("all");
  const [countryCode, setCountryCodeState] = useState("US");

  useEffect(() => {
    const savedScope = window.localStorage.getItem(scopeKey) as NewsScope | null;
    const savedCountry = window.localStorage.getItem(countryKey);

    if (savedScope === "country" || savedScope === "international" || savedScope === "all") {
      setScopeState(savedScope);
    }

    if (savedCountry) {
      setCountryCodeState(savedCountry);
    }
  }, []);

  function setScope(nextScope: NewsScope) {
    setScopeState(nextScope);
    window.localStorage.setItem(scopeKey, nextScope);
  }

  function setCountryCode(nextCountryCode: string) {
    setCountryCodeState(nextCountryCode);
    window.localStorage.setItem(countryKey, nextCountryCode);
  }

  return { scope, setScope, countryCode, setCountryCode };
}
