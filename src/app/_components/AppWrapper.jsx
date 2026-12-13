// Holds the visitor's accessibility settings (theme, plain font, font size), renders the
// accessibility menu, and applies the settings: the theme to <html data-theme>, the font settings
// to the page content. A theme choice wins over the system preference; Reset (theme null) goes
// back to following the system.
"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";

import AccessMenu from "@/app/_components/accessibility/AccessMenu";

// The copy font: 400 for text, 600 for the post subHeaders, 700 for the bold labels (the navbar
// links, the buttons and the cells that are links). The italic is loaded too, so italic text in a
// post is the font's own italic rather than one the browser slants.
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--main-font",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// The headings' font, applied to h1–h6 in globals.css through --heading-font.
const spaceGrotesk = Space_Grotesk({
  variable: "--heading-font",
  weight: "700",
  subsets: ["latin"],
});

const DARK_SYSTEM_QUERY = "(prefers-color-scheme: dark)";
// The four font size steps, the one place they are set: they give 1rem, 1.125rem, 1.25rem and
// 1.375rem (16, 18, 20 and 22px). AccessMenu gets them as a prop, for its dots.
const FONT_SIZE_LEVELS = [1, 1.5, 2, 2.5];
const FONT_SIZE_STEP = 0.5;
const MIN_FONT_SIZE_ADJUST = FONT_SIZE_LEVELS[0];
const MAX_FONT_SIZE_ADJUST = FONT_SIZE_LEVELS[FONT_SIZE_LEVELS.length - 1];
// theme: null follows the system preference; "light" or "dark" is the visitor's choice.
const DEFAULT_SETTINGS = {
  theme: null,
  isRemoveFontStyle: false,
  fontSizeAdjust: MIN_FONT_SIZE_ADJUST,
};

function subscribeToSystemTheme(onChange) {
  const query = window.matchMedia(DARK_SYSTEM_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getIsSystemDark() {
  return window.matchMedia(DARK_SYSTEM_QUERY).matches;
}

// The server can't know the system preference; the client corrects it on hydration.
function getIsSystemDarkOnServer() {
  return false;
}

export default function AppWrapper({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const isSystemDark = useSyncExternalStore(
    subscribeToSystemTheme,
    getIsSystemDark,
    getIsSystemDarkOnServer,
  );

  const isThemeDark =
    settings.theme === "dark" || (settings.theme === null && isSystemDark);

  // With no choice, <html> has no data-theme and the CSS follows the system preference.
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme) root.setAttribute("data-theme", settings.theme);
    else root.removeAttribute("data-theme");
  }, [settings.theme]);

  function toggleTheme() {
    setSettings((prev) => ({ ...prev, theme: isThemeDark ? "light" : "dark" }));
  }

  function toggleRemoveFontStyle() {
    setSettings((prev) => ({
      ...prev,
      isRemoveFontStyle: !prev.isRemoveFontStyle,
    }));
  }

  // direction is 1 (larger) or -1 (smaller): one step, kept within the levels.
  function adjustFontSize(direction) {
    setSettings((prev) => ({
      ...prev,
      fontSizeAdjust: Math.max(
        MIN_FONT_SIZE_ADJUST,
        Math.min(
          MAX_FONT_SIZE_ADJUST,
          prev.fontSizeAdjust + direction * FONT_SIZE_STEP,
        ),
      ),
    }));
  }

  function resetSettings() {
    setSettings(DEFAULT_SETTINGS);
  }

  return (
    <>
      <AccessMenu
        isThemeDark={isThemeDark}
        isRemoveFontStyle={settings.isRemoveFontStyle}
        fontSizeAdjust={settings.fontSizeAdjust}
        fontSizeLevels={FONT_SIZE_LEVELS}
        toggleTheme={toggleTheme}
        toggleRemoveFontStyle={toggleRemoveFontStyle}
        adjustFontSize={adjustFontSize}
        resetSettings={resetSettings}
      />
      <article
        className={`appContainer ${spaceGrotesk.variable} ${
          settings.isRemoveFontStyle ? "accessible-font" : ibmPlexMono.className
        }`}
        style={{ fontSize: `${0.75 + 0.25 * settings.fontSizeAdjust}rem` }}
      >
        {children}
      </article>
    </>
  );
}
