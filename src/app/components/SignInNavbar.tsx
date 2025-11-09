"use client"

import React from 'react'
import Link from 'next/link'

const categories = ['Fashion','Men','Women','Kids','Accessories','Electronics','Beauty','Toys']

export default function SignInNavbar() {
  return (
    <header className="w-full border-b bg-white dark:bg-[#0b1220] text-gray-800 dark:text-gray-100 fixed top-0 left-0 right-0 z-40">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-lg">Cloak</Link>
        <nav className="flex gap-4 text-sm">
          {categories.map((c) => (
            <Link key={c} href="#" className="hover:underline">{c}</Link>
          ))}
        </nav>
      </div>
      <div className="h-14" />
    </header>
  )
}
