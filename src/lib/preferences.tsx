"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { FAVORITES_KEY, LANG_KEY, RECENT_KEY } from "./shopProfile";

export type UiLang = "en" | "hi";

const UI_STRINGS = {
  en: {
    brandSub: "Cafe Tools",
    navHome: "Home",
    navAllTools: "All Tools",
    navGovSites: "Gov All Site",
    navPaymentQr: "Payment QR",
    navFileDrop: "File Drop",
    navAbout: "About Us",
    searchPlaceholder: "Search 150+ tools (passport, PDF, file drop, galla)...",
    heroBadge: "Trusted Online Tools for Cyber Cafés, Print Shops & CSC Centers",
    heroTitle: "Smart Print & Cyber Cafe Tools",
    heroSubtitle:
      "Create passport-size photos, bulk photo sheets, crop Aadhaar cards, receive customer files via QR, close daily galla hisab, and access 170+ Indian government portals.",
    favoritesTitle: "Pinned & Recent Tools",
    favoritesEmpty: "Pin your daily tools with the star icon for 1-click access.",
    deadlinesTitle: "Sarkari Form Deadlines & Alerts",
    deadlinesSub: "Major exam timelines with direct photo & portal shortcuts",
    shopSettings: "Shop Profile",
    backupData: "Backup Data",
    openPhotoTool: "Photo Tool",
    officialPortal: "Portal",
    langToggle: "हिं / EN",
  },
  hi: {
    brandSub: "कैफ़े टूल्स",
    navHome: "होम",
    navAllTools: "सभी टूल्स",
    navGovSites: "सरकारी साइट्स",
    navPaymentQr: "पेमेंट QR",
    navFileDrop: "फाइल ड्रॉप",
    navAbout: "हमारे बारे में",
    searchPlaceholder: "150+ टूल्स खोजें (पासपोर्ट, PDF, फाइल ड्रॉप, गल्ला)...",
    heroBadge: "साइबर कैफ़े, प्रिंट शॉप और CSC सेंटर के लिए भरोसेमंद टूल्स",
    heroTitle: "स्मार्ट प्रिंट और साइबर कैफ़े टूल्स",
    heroSubtitle:
      "पासपोर्ट फोटो, बल्क फोटो शीट, आधार कार्ड क्रॉप, QR से कस्टमर फाइल रिसीव, दैनिक गल्ला हिसाब और 170+ भारतीय सरकारी पोर्टल एक ही जगह।",
    favoritesTitle: "पिन किए गए और हाल के टूल्स",
    favoritesEmpty: "तेज़ इस्तेमाल के लिए अपने रोज़ के टूल्स को स्टार आइकन से पिन करें।",
    deadlinesTitle: "सरकारी फॉर्म लास्ट डेट और अलर्ट",
    deadlinesSub: "प्रमुख परीक्षाओं की जानकारी और फोटो/पोर्टल शॉर्टकट",
    shopSettings: "दुकान प्रोफ़ाइल",
    backupData: "डेटा बैकअप",
    openPhotoTool: "फोटो टूल",
    officialPortal: "पोर्टल",
    langToggle: "EN / हिं",
  },
} as const;

interface PreferencesContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  toggleLang: () => void;
  t: (typeof UI_STRINGS)["en"] | (typeof UI_STRINGS)["hi"];
  favorites: string[];
  recent: string[];
  toggleFavorite: (slug: string) => void;
  isFavorite: (slug: string) => boolean;
  recordRecent: (slug: string) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<UiLang>("en");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);

  const syncFromStorage = () => {
    try {
      const savedLang = window.localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "hi") setLangState(savedLang);
      const savedFav = window.localStorage.getItem(FAVORITES_KEY);
      if (savedFav) setFavorites(JSON.parse(savedFav) as string[]);
      const savedRec = window.localStorage.getItem(RECENT_KEY);
      if (savedRec) setRecent(JSON.parse(savedRec) as string[]);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    syncFromStorage();
    window.addEventListener("cct-data-restored", syncFromStorage);
    return () => window.removeEventListener("cct-data-restored", syncFromStorage);
  }, []);

  const setLang = (next: UiLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");

  const toggleFavorite = (slug: string) => {
    setFavorites((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [slug, ...prev].slice(0, 12);
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isFavorite = (slug: string) => favorites.includes(slug);

  const recordRecent = (slug: string) => {
    setRecent((prev) => {
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 8);
      try {
        window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <PreferencesContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: UI_STRINGS[lang],
        favorites,
        recent,
        toggleFavorite,
        isFavorite,
        recordRecent,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    return {
      lang: "en" as UiLang,
      setLang: () => undefined,
      toggleLang: () => undefined,
      t: UI_STRINGS.en,
      favorites: [] as string[],
      recent: [] as string[],
      toggleFavorite: () => undefined,
      isFavorite: () => false,
      recordRecent: () => undefined,
    };
  }
  return ctx;
}
