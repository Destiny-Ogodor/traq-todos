"use client";

import { SessionProvider } from "next-auth/react";
import { SettingsProvider } from "@/lib/context/SettingsContext";
import SettingsModal from "../components/SettingsModal";

const Provider = ({ children, session }) => {
  return (
    <SessionProvider session={session}>
      <SettingsProvider>
        {children}
        {/* Keep modal mounted globally so it reacts to URL hash */}
        <SettingsModal />
      </SettingsProvider>
    </SessionProvider>
  );
};

export default Provider;
