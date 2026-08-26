"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface ProfileContextType {
  avatarUrl: string | null;
  setAvatarUrl: (url: string | null) => void;
}

const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [avatarUrl, setAvatarUrlState] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("avatarUrl") ?? null;
    }
    return null;
  });

  const setAvatarUrl = (url: string | null) => {
    setAvatarUrlState(url);
    if (url) {
      localStorage.setItem("avatarUrl", url);
    } else {
      localStorage.removeItem("avatarUrl");
    }
  };

  return (
    <ProfileContext.Provider value={{ avatarUrl, setAvatarUrl }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfileContext() {
  const ctx = useContext(ProfileContext);
  if (!ctx)
    throw new Error("useProfileContext must be used within ProfileProvider");
  return ctx;
}
