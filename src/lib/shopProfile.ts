"use client";

import { useEffect, useState } from "react";

export interface ShopProfile {
  shopName: string;
  ownerName: string;
  phone: string;
  email: string;
  address: string;
  gstNumber: string;
  upiId: string;
  tagline: string;
  footerNote: string;
}

export const SHOP_PROFILE_KEY = "cct_shop_profile_v1";
export const FAVORITES_KEY = "cct_favorite_tools_v1";
export const RECENT_KEY = "cct_recent_tools_v1";
export const LANG_KEY = "cct_ui_lang_v1";
export const GALLA_HISTORY_KEY = "cct_galla_closing_v1";

export const DEFAULT_SHOP_PROFILE: ShopProfile = {
  shopName: "",
  ownerName: "",
  phone: "",
  email: "",
  address: "",
  gstNumber: "",
  upiId: "",
  tagline: "Online Form • Print • Xerox • Lamination • PVC Card",
  footerNote: "Thank you for visiting! Please check your documents before leaving.",
};

export function loadShopProfile(): ShopProfile {
  if (typeof window === "undefined") return DEFAULT_SHOP_PROFILE;
  try {
    const raw = window.localStorage.getItem(SHOP_PROFILE_KEY);
    if (!raw) return DEFAULT_SHOP_PROFILE;
    return { ...DEFAULT_SHOP_PROFILE, ...(JSON.parse(raw) as Partial<ShopProfile>) };
  } catch {
    return DEFAULT_SHOP_PROFILE;
  }
}

export function saveShopProfile(profile: ShopProfile): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SHOP_PROFILE_KEY, JSON.stringify(profile));
  window.dispatchEvent(new CustomEvent("cct-shop-profile-updated", { detail: profile }));
}

export function useShopProfile() {
  const [profile, setProfile] = useState<ShopProfile>(DEFAULT_SHOP_PROFILE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProfile(loadShopProfile());
    setLoaded(true);

    const onUpdate = (e: Event) => {
      const custom = e as CustomEvent<ShopProfile>;
      setProfile(custom.detail || loadShopProfile());
    };
    window.addEventListener("cct-shop-profile-updated", onUpdate);
    return () => window.removeEventListener("cct-shop-profile-updated", onUpdate);
  }, []);

  const updateProfile = (next: ShopProfile) => {
    setProfile(next);
    saveShopProfile(next);
  };

  return { profile, loaded, updateProfile };
}

export function exportAllCafeDataJson(): { json: string; keyCount: number } {
  if (typeof window === "undefined") return { json: "{}", keyCount: 0 };
  const data: Record<string, string> = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (!key) continue;
    if (
      key.startsWith("cct_") ||
      key.startsWith("cybercafe_") ||
      key.startsWith("cafe_") ||
      key.includes("ledger") ||
      key.includes("token") ||
      key.includes("order") ||
      key.includes("notepad") ||
      key.includes("expense")
    ) {
      const val = window.localStorage.getItem(key);
      if (val !== null) data[key] = val;
    }
  }
  const payload = {
    app: "Cyber Cafe Tools",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
  return { json: JSON.stringify(payload, null, 2), keyCount: Object.keys(data).length };
}

export function importAllCafeDataJson(rawJson: string): { ok: boolean; count: number; error?: string } {
  if (typeof window === "undefined") return { ok: false, count: 0, error: "Not in browser" };
  try {
    const parsed = JSON.parse(rawJson) as { data?: Record<string, string> };
    const source = parsed && typeof parsed.data === "object" && parsed.data ? parsed.data : null;
    if (!source) {
      return { ok: false, count: 0, error: "Invalid backup file format (missing data object)." };
    }
    let count = 0;
    for (const [key, val] of Object.entries(source)) {
      if (typeof val === "string") {
        window.localStorage.setItem(key, val);
        count++;
      }
    }
    window.dispatchEvent(new CustomEvent("cct-shop-profile-updated", { detail: loadShopProfile() }));
    window.dispatchEvent(new CustomEvent("cct-data-restored"));
    return { ok: true, count };
  } catch (err) {
    return {
      ok: false,
      count: 0,
      error: err instanceof Error ? err.message : "Failed to parse JSON backup.",
    };
  }
}

export function triggerJsonDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
