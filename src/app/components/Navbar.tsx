"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSettings } from "../context/SettingsContext";
import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs"; // ✅ Clerk imports

export default function DesktopNavbar() {
  const [themeNavy, setThemeNavy] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "navy";
  });
  const [openMenu, setOpenMenu] = useState<"login" | "more" | null>(null);
  const loginRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { t } = useSettings();

  useEffect(() => {
    if (themeNavy) document.documentElement.classList.add("navy");
    else document.documentElement.classList.remove("navy");
  }, [themeNavy]);

  const toggleTheme = () => {
    const newTheme = !themeNavy;
    setThemeNavy(newTheme);
    localStorage.setItem("theme", newTheme ? "navy" : "light");
  };

  const handleMouseEnter = (menu: "login" | "more") => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setOpenMenu(null), 200);
  };

  return (
    <header
      className={`w-full border-b transition-colors duration-300 ${
        themeNavy ? "bg-[#001f3f] text-white" : "bg-white text-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 h-16">
        {/* LOGO */}
        <button onClick={toggleTheme} className="flex items-center gap-2">
          <Image src="/logo.png" alt="Cloak" width={44} height={44} className="rounded-full" />
          <span className="font-serif text-2xl font-bold">Cloak</span>
        </button>

        {/* SEARCH */}
        <div className="flex-1 flex items-center">
          <input
            className="w-full border border-gray-200 rounded-l-full py-2 px-4 text-sm focus:outline-none"
            placeholder="Search for Products, Brands and More"
          />
          <button className="bg-sky-500 text-white px-4 py-2 rounded-r-full">Search</button>
        </div>

        {/* RIGHT LINKS */}
        <div className="flex items-center gap-6 text-sm">
          {/* LOGIN DROPDOWN (Signed Out Users Only) */}
          <SignedOut>
            <div
              className="relative"
              ref={loginRef}
              onMouseEnter={() => handleMouseEnter("login")}
              onMouseLeave={handleMouseLeave}
            >
              <button className="flex items-center gap-2 hover:text-sky-400">
                👤 {t("LOGIN")} ▾
              </button>

              {openMenu === "login" && (
                <div className="absolute right-0 top-10 w-64 bg-white text-gray-800 shadow-lg rounded-lg py-4 animate-fadeIn z-50">
                  <p className="text-sm text-gray-600 mb-3 text-center">
                    New customer?{" "}
                    <Link href="/sign-up" className="text-sky-600 font-medium">
                      {t("SIGN_UP")}
                    </Link>
                  </p>
                  <ul className="flex flex-col items-center gap-2 text-base">
                    <li>
                      <Link href="/sign-in" className="hover:text-sky-500">Sign In</Link>
                    </li>
                    <li><Link href="#">Orders</Link></li>
                    <li><Link href="#">Wishlist</Link></li>
                    <li><Link href="#">Rewards</Link></li>
                    <li><Link href="#">Gift Cards</Link></li>
                  </ul>
                </div>
              )}
            </div>
          </SignedOut>

          {/* SIGNED-IN USER BUTTON */}
          <SignedIn>
            <UserButton afterSignOutUrl="/" appearance={{
              elements: {
                avatarBox: "w-8 h-8 rounded-full border border-gray-300",
              }
            }} />
          </SignedIn>

          <Link href="#" className="hover:text-sky-400">🛒 Cart</Link>
          <Link href="#" className="hover:text-sky-400">Become a Seller</Link>

          {/* MORE MENU */}
          <div
            className="relative"
            ref={moreRef}
            onMouseEnter={() => handleMouseEnter("more")}
            onMouseLeave={handleMouseLeave}
          >
            <button className="px-2 py-1 hover:text-sky-400">⋮</button>
            {openMenu === "more" && (
              <div className="absolute right-0 top-8 w-64 bg-white text-gray-800 shadow-lg rounded-lg py-4 animate-fadeIn z-50">
                <ul className="flex flex-col items-center gap-2 text-base">
                  <li><Link href="#">Notification Preferences</Link></li>
                  <li><Link href="#">24x7 Customer Care</Link></li>
                  <li><Link href="#">Advertise</Link></li>
                  <li><Link href="#">Download App</Link></li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
