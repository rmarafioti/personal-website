// The site navigation: a Home link on the left and the section links on desktop; the same Home
// link and a menu button holding the section links on mobile. The current page's link is
// marked aria-current and highlighted in the bar (not in the mobile menu's list). A Client
// Component for the mobile menu's open state and the current path.
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* naming conventions to define responsive design */
import pc from "@/app/_styling/navbar.module.css";
import mobile from "@/app/_styling/mobile_nav.module.css";

// The section links. Home is not one of them: it has its own place on the left.
const NAV_LINKS = [
  { href: "/blog", label: "Blog" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // When Vercel regenerates the home page after a revalidation, the server renders it with the
  // path "/index", and hydration keeps that render's classes, so Home loaded unhighlighted.
  const rawPathname = usePathname();
  const pathname = rawPathname === "/index" ? "/" : rawPathname;

  // A section's link stays highlighted on its sub-pages (Blog on a post).
  function isActive(href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <nav>
        <Link
          href="/"
          className={`${pc.nav_icon} ${pc.nav_link} ${isActive("/") ? pc.active_link : ""}`}
          aria-current={isActive("/") ? "page" : undefined}
        >
          Home
        </Link>
        <div className={pc.link_container}>
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`${pc.nav_link} ${isActive(href) ? pc.active_link : ""}`}
              aria-current={isActive(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* mobile navigation menu below */}
        <div className={pc.mobile_nav}>
          <Link
            href="/"
            className={`${pc.nav_link} ${isActive("/") ? pc.active_link : ""}`}
            aria-current={isActive("/") ? "page" : undefined}
            onClick={closeMenu}
          >
            Home
          </Link>
          {/* hamburger menu */}
          <button
            type="button"
            id={mobile.hamMenuContainer}
            onClick={toggleMenu}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className={`${mobile.menuButtonBurger} ${
                isMenuOpen ? mobile.open : ""
              }`}
            ></span>
          </button>
        </div>
      </nav>

      {/* mobile menu */}
      <menu
        id="mobile-menu"
        className={`${pc.menu} ${isMenuOpen ? pc.active : ""}`}
        aria-label="Mobile Navigation"
      >
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={mobile.nav_link}
            aria-current={isActive(href) ? "page" : undefined}
            onClick={closeMenu}
          >
            {label}
          </Link>
        ))}
      </menu>
    </>
  );
}
