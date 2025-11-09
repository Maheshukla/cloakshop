"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import MobileNavbar from "./MobileNavbar";
import DesktopNavbar from "./Navbar";
import { useSettings } from "../context/SettingsContext";

const categories = [
  { name: "Fashion", img: "/categories/fashion.png" },
  { name: "Men", img: "/categories/men.png" },
  { name: "Women", img: "/categories/women.png" },
  { name: "Kids", img: "/categories/kids.png" },
  { name: "Accessories", img: "/categories/accessories.png" },
  { name: "Electronics", img: "/categories/electronics.png" },
  { name: "Beauty", img: "/categories/beauty.png" },
  { name: "Toys", img: "/categories/toys.png" },
];

export default function TopFixed() {
  const [isNavyTheme, setIsNavyTheme] = useState(false);
  const { t } = useSettings();

  useEffect(() => {
    const updateTheme = () =>
      setIsNavyTheme(document.documentElement.classList.contains("navy"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-50 ${
          isNavyTheme ? "bg-[#001f3f] text-white" : "bg-white text-gray-900"
        } border-b shadow-sm`}
      >
        {/* Marquee */}
        <div className="border-b text-sky-500 font-medium text-center text-sm py-1 bg-transparent">
          <span className="animate-marquee inline-block">{t("WELCOME")}</span>
        </div>

        {/* Navbar */}
        <div className="hidden md:block">
          <DesktopNavbar />
        </div>
        <div className="block md:hidden">
          <MobileNavbar />
        </div>

        {/* Category Strip — Directly below navbar */}
        <div
            className={`border-t border-gray-200 top-[120px] md:top-[85px] ${
            isNavyTheme ? "bg-[#001f3f]" : "bg-white"
          }`}
        >
          <div className="px-3 py-2 overflow-x-auto scrollbar-hide">
            <div className="flex justify-center gap-4 min-w-max">
              {categories.map((cat, i) => (
                <div key={i} className="flex flex-col items-center text-xs md:text-sm font-medium hover:text-sky-400 cursor-pointer">
                  <div
                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-sm transition ${
                      isNavyTheme ? "bg-white/20 border border-white/40" : "bg-gray-100"
                    }`}
                  >
                    <Image src={cat.img} alt={cat.name} width={35} height={35} />
                  </div>
                  <span className="mt-2 text-center">{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
