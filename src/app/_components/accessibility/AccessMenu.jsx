// The accessibility menu: Theme, Remove Font Style and Font Size (four steps), with Reset. Every
// control is a real button, so the menu works by keyboard. The settings, and the font size steps
// it shows as dots, live in AppWrapper. The open button is the navbar's last cell and toggles the
// panel, which slides in to the left from the right edge (access_menu.module.css) and closes with
// the button or its X.
"use client";

import { useState } from "react";
import { FaCircle, FaMinus, FaPlus, FaXmark } from "react-icons/fa6";
import { IoAccessibility } from "react-icons/io5";

import Toggle from "./Toggle";

import styles from "@/app/_styling/access_menu.module.css";

export default function AccessMenu({
  isThemeDark,
  isRemoveFontStyle,
  fontSizeAdjust,
  fontSizeLevels,
  toggleTheme,
  toggleRemoveFontStyle,
  adjustFontSize,
  resetSettings,
}) {
  const [isMenuVisible, setIsMenuVisible] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${styles.accessIcon} ${isMenuVisible ? styles.iconOpen : ""}`}
        onClick={() => setIsMenuVisible((prev) => !prev)}
        aria-label="Accessibility menu"
        aria-expanded={isMenuVisible}
        aria-controls="access-menu"
      >
        <IoAccessibility aria-hidden="true" />
      </button>

      {/* Always in the page, so it can slide in; while closed it is hidden and its controls
          can't be reached (access_menu.module.css). */}
      <menu
        id="access-menu"
        className={`${styles.accessMenu} ${isMenuVisible ? styles.open : ""}`}
      >
        <div className={styles.headerSection}>
          <p className={styles.menuHeader}>Accessibility Menu</p>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setIsMenuVisible(false)}
            aria-label="Close accessibility menu"
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <article className={styles.controls}>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Theme</p>
            <div className={styles.controlItem}>
              <Toggle
                label="Dark theme"
                onToggle={toggleTheme}
                isToggled={isThemeDark}
              />
            </div>
          </div>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Remove Font Style</p>
            <div className={styles.controlItem}>
              <Toggle
                label="Remove font style"
                onToggle={toggleRemoveFontStyle}
                isToggled={isRemoveFontStyle}
              />
            </div>
          </div>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Font Size</p>
            <div className={styles.resizingContainer}>
              <button
                type="button"
                className={styles.sizeItem}
                onClick={() => adjustFontSize(-1)}
                aria-label="Decrease font size"
              >
                <FaMinus aria-hidden="true" />
              </button>
              <div className={styles.indicators} aria-hidden="true">
                {fontSizeLevels.map((level) => (
                  <FaCircle
                    key={level}
                    className={`${styles.indicator} ${
                      fontSizeAdjust === level ? styles.active : ""
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.sizeItem}
                onClick={() => adjustFontSize(1)}
                aria-label="Increase font size"
              >
                <FaPlus aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
        <button
          type="button"
          className={styles.resetButton}
          onClick={resetSettings}
        >
          Reset
        </button>
      </menu>
    </>
  );
}
