import type { ViewerProfileId } from "@/types/catalog";

const PROFILE_KEY = "yd_portfolio_profile_v1";
const SHORTLIST_KEY = "yd_portfolio_shortlist_v1";
const INTRO_SEEN_KEY = "yd_portfolio_intro_seen_v1";

export function readStoredProfile(): ViewerProfileId | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.sessionStorage.getItem(PROFILE_KEY);
    if (
      value === "recruiter" ||
      value === "founder" ||
      value === "growth" ||
      value === "builder"
    ) {
      return value;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeStoredProfile(profileId: ViewerProfileId | null): void {
  if (typeof window === "undefined") return;
  try {
    if (profileId) {
      window.sessionStorage.setItem(PROFILE_KEY, profileId);
    } else {
      window.sessionStorage.removeItem(PROFILE_KEY);
    }
  } catch {
    // Storage unavailable (private mode, etc.)
  }
}

export function readShortlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function writeShortlist(slugs: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(slugs));
  } catch {
    // Storage unavailable
  }
}

export function readIntroSeen(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeIntroSeen(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage unavailable
  }
}
