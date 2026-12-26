export interface LocalProfile {
  full_name: string;
  farm_location: string;
  farm_size: string;
  avatar_url: string;
}

const PROFILE_STORAGE_KEY = "agriadvisor_profile";

const DEFAULT_PROFILE: LocalProfile = {
  full_name: "",
  farm_location: "",
  farm_size: "",
  avatar_url: "",
};

export const loadProfile = (): LocalProfile => {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw) as Partial<LocalProfile>;
    return {
      full_name: parsed.full_name || "",
      farm_location: parsed.farm_location || "",
      farm_size: parsed.farm_size || "",
      avatar_url: parsed.avatar_url || "",
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
};

export const saveProfile = (updates: Partial<LocalProfile>): LocalProfile => {
  const next: LocalProfile = { ...loadProfile(), ...updates };
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
  return next;
};
