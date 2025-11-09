"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AuthNavbar() {
  const [themeNavy, setThemeNavy] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "navy";
  });
  const [openMenu, setOpenMenu] = useState(false);
  const loginRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("navy", themeNavy);

    const handleClickOutside = (e: MouseEvent) => {
      if (loginRef.current && !loginRef.current.contains(e.target as Node)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [themeNavy]);

  const toggleTheme = () => {
    const newTheme = !themeNavy;
    setThemeNavy(newTheme);
    localStorage.setItem("theme", newTheme ? "navy" : "light");
    document.documentElement.classList.toggle("navy", newTheme);
  };

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 border-b transition-colors duration-300 ${
        themeNavy ? "bg-[#001f3f] text-white" : "bg-white text-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4 h-16">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Cloak"
            width={42}
            height={42}
            className="rounded-full"
          />
          <span className="font-serif text-2xl font-bold">Cloak</span>
        </Link>

        {/* SEARCH */}
        <div className="flex-1 flex items-center max-w-xl">
          <input
            className={`w-full border rounded-l-full py-2 px-4 text-sm focus:outline-none ${
              themeNavy
                ? "border-gray-700 bg-[#001f3f] text-white placeholder-gray-300"
                : "border-gray-300 bg-white text-gray-800 placeholder-gray-500"
            }`}
            placeholder="Search for Products, Brands and More"
          />
          <button className="bg-sky-500 text-white px-4 py-2 rounded-r-full">
            Search
          </button>
        </div>

        {/* RIGHT LINKS */}
        <div className="flex items-center gap-4 text-sm">
          <button
            onClick={toggleTheme}
            className="hover:text-sky-400 transition"
          >
            {themeNavy ? "☀️ Light" : "🌙 Navy"}
          </button>

          {/* LOGIN DROPDOWN */}
          <div className="relative" ref={loginRef}>
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className="flex items-center gap-2 hover:text-sky-400 transition"
            >
              👤 Login ▾
            </button>
            {openMenu && (
              <div className="absolute right-0 top-10 w-56 bg-white text-gray-800 shadow-xl rounded-lg py-4 z-50">
                <p className="text-sm text-gray-600 mb-3 text-center">
                  New customer?{" "}
                  <Link href="/sign-up" className="text-sky-600 font-medium">
                    Sign Up
                  </Link>
                </p>
                <ul className="flex flex-col items-center gap-2 text-base">
                  <li>
                    <Link href="/sign-in">My Profile</Link>
                  </li>
                  <li>
                    <Link href="#">Orders</Link>
                  </li>
                  <li>
                    <Link href="#">Wishlist</Link>
                  </li>
                  <li>
                    <Link href="#">Rewards</Link>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <Link href="#" className="hover:text-sky-400 transition">
            🛒 Cart
          </Link>
          <Link href="#" className="hover:text-sky-400 transition">
            Become a Seller
          </Link>
        </div>
      </div>
    </header>
  );
}
