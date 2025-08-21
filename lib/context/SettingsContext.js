"use client";
import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || "";
      if (hash.startsWith("#settings/")) {
        setActiveTab(hash.replace("#settings/", ""));
      } else {
        setActiveTab(null);
      }
    };
    handleHashChange(); // run on mount to catch initial #settings/...
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const openSettings = (tab = "appearance") => {
    // Assigning without '#' is fine; browser prepends it.
    window.location.hash = `settings/${tab}`;
  };

  const closeSettings = () => {
    // Clear the hash cleanly (no navigation).
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
    // Update state immediately so UI closes without waiting for hashchange.
    setActiveTab(null);
  };

  return (
    <SettingsContext.Provider
      value={{ activeTab, openSettings, closeSettings }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
};
