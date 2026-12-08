"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type ThemeMode = "dark" | "light";

interface DeskUIContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toastMessage: string | null;
  showToast: (message: string) => void;
  contactTopicPreset: string | null;
  setContactTopicPreset: (topic: string | null) => void;
}

const DeskUIContext = createContext<DeskUIContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [contactTopicPreset, setContactTopicPreset] = useState<string | null>(
    null
  );

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") {
      setThemeState(attr);
    } else {
      const stored = window.localStorage.getItem("desk-theme");
      if (stored === "light" || stored === "dark") {
        setThemeState(stored);
        document.documentElement.setAttribute("data-theme", stored);
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    }
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    document.documentElement.setAttribute("data-theme", mode);
    try {
      window.localStorage.setItem("desk-theme", mode);
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("desk-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      commandOpen,
      setCommandOpen,
      toastMessage,
      showToast,
      contactTopicPreset,
      setContactTopicPreset,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      commandOpen,
      toastMessage,
      showToast,
      contactTopicPreset,
    ]
  );

  return (
    <DeskUIContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[110] flex items-center gap-2.5 rounded-md border border-accent/40 bg-surface px-4 py-2.5 font-mono text-xs text-ink shadow-xl"
        >
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </DeskUIContext.Provider>
  );
}

export function useDeskUI() {
  const ctx = useContext(DeskUIContext);
  if (!ctx) {
    throw new Error("useDeskUI must be used inside ThemeProvider");
  }
  return ctx;
}
