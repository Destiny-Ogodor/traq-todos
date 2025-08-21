"use client";

import { useRef } from "react";
import { useSettings } from "@/lib/context/SettingsContext";
import { X, Cog, Info, Palette, Volume2, Keyboard } from "lucide-react";

const tabs = [
  {
    id: "appearance",
    label: "Appearance",
    icon: <Palette className="size-4" />,
  },
  { id: "general", label: "General", icon: <Cog className="size-4" /> },
  { id: "emoji", label: "Emoji", icon: <span className="text-base">😊</span> },
  {
    id: "read-aloud",
    label: "Read Aloud",
    icon: <Volume2 className="size-4" />,
  },
  { id: "shortcut", label: "Shortcut", icon: <Keyboard className="size-4" /> },
  { id: "about", label: "About", icon: <Info className="size-4" /> },
];

export default function SettingsModal() {
  const { activeTab, closeSettings } = useSettings();
  const modalRef = useRef(null);

  if (!activeTab) return null;

  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      closeSettings();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={handleOverlayClick} // listen for outside clicks
    >
      <div
        ref={modalRef}
        className="w-[70%] max-w-5xl bg-neutral-900 rounded-2xl shadow-lg flex overflow-hidden"
      >
        {/* Sidebar */}
        <aside className="w-64 border-r border-neutral-700">
          <div className="flex justify-between items-center p-4 border-b border-neutral-700 w-full">
            <div>
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Cog className="size-5" /> Settings
              </h2>
              <p className="text-sm text-neutral-400">
                Manage your preferences
              </p>
            </div>
            <button
              onClick={closeSettings}
              className="p-2 hover:bg-neutral-800 rounded-full"
              aria-label="Close settings"
            >
              <X className="size-5" />
            </button>
          </div>

          <ul className="mt-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
                      ${
                        isActive
                          ? "bg-neutral-800 border-r-[3px] border-rose-500"
                          : "hover:bg-neutral-800 border-r border-neutral-700"
                      }`}
                    onClick={() =>
                      (window.location.hash = `settings/${tab.id}`)
                    }
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Content */}
        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold capitalize">{activeTab}</h3>
          </div>
          <p className="text-neutral-400">
            Content for <strong>{activeTab}</strong> goes here.
          </p>
        </main>
      </div>
    </div>
  );
}
