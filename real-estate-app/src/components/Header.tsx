"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/60 backdrop-blur border-b border-black/10 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          <span className="text-blue-600">Estate</span>Pro
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link href="#listings" className="hover:text-blue-600 transition-colors">Listings</Link>
          <Link href="#agents" className="hover:text-blue-600 transition-colors">Agents</Link>
          <Link href="#contact" className="hover:text-blue-600 transition-colors">Contact</Link>
        </nav>
        <Link
          href="#contact"
          className="inline-flex items-center rounded-full bg-blue-600 text-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-blue-700 transition-colors"
        >
          Get in Touch
        </Link>
      </div>
    </header>
  );
}

