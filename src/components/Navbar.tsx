"use client";

import { useState } from "react";
import Image from "next/image";
import { SearchIcon, BagIcon, UserIcon, HamburgerIcon } from "./icons/NavIcons";

const NAV_ITEMS = ["Shop All", "Shop by Benefits", "About", "Bundles", "Contact"];

/**
 * Navbar Component
 * Sticky header with logo, centered nav, icon group (Figma specs).
 * Hamburger opens mobile menu drawer on small screens.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="relative z-30 h-[110px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.png"
            alt=""
            fill
            className="object-cover object-top"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/75" />
        </div>
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] items-center pl-4 pr-4 sm:pl-6 sm:pr-6 lg:px-10">
          <div className="flex items-center pl-[80px]">
            <a href="/" aria-label="TTL homepage" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="TTL Logo"
                width={291}
                height={75}
                className="h-[75px] w-[291px] object-contain"
              />
            </a>
          </div>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:flex"
          >
            <ul
              className="flex items-center gap-[52px] text-[16px] font-medium leading-[1.5] text-white"
              style={{
                fontFamily:
                  "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              }}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="cursor-pointer transition-colors duration-200 hover:text-gray-200 focus-visible:outline-none focus-visible:underline"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-8 pr-[48px] text-white">
            <div className="hidden items-center gap-10 lg:flex">
              <button
                type="button"
                aria-label="Search"
                className="flex items-center justify-center rounded-full text-white transition-colors duration-200 hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <SearchIcon className="h-[14px] w-[14px] text-white" />
              </button>
              <button
                type="button"
                aria-label="Cart"
                className="relative flex items-center justify-center rounded-full text-white transition-colors duration-200 hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <BagIcon className="h-4 w-4 text-white" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium">
                  0
                </span>
              </button>
              <button
                type="button"
                aria-label="Account"
                className="flex items-center justify-center rounded-full text-white transition-colors duration-200 hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <UserIcon className="h-[18px] w-[15px] text-white" />
              </button>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded border border-white text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="sr-only">Toggle navigation</span>
              <HamburgerIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay + drawer */}
      <div
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal="true"
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-xs border-l border-white/10 bg-slate-900 shadow-2xl transition-transform duration-300 ease-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <span className="font-display font-bold text-white">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-white/10"
              onClick={() => setMenuOpen(false)}
            >
              <span className="material-icons-outlined">close</span>
            </button>
          </div>
          <nav aria-label="Mobile primary" className="p-6">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="w-full rounded-lg px-4 py-3 text-left font-medium text-white transition-colors duration-200 hover:bg-white/10"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              <button
                type="button"
                aria-label="Search"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-200 hover:bg-white/10"
              >
                <SearchIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Cart"
                className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-200 hover:bg-white/10"
              >
                <BagIcon className="h-5 w-5" />
                <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-medium">
                  0
                </span>
              </button>
              <button
                type="button"
                aria-label="Account"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-200 hover:bg-white/10"
              >
                <UserIcon className="h-5 w-5" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
