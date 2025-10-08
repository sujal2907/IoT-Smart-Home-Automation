"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/40">
      <div className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="text-lg font-semibold tracking-tight"><span className="text-blue-600">Estate</span>Pro</div>
          <p className="mt-3 text-sm text-black/70 dark:text-white/70">Find your dream home with curated properties across the city.</p>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-wider">Company</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="#" className="hover:text-blue-600 transition-colors">About</Link></li>
            <li><Link href="#" className="hover:text-blue-600 transition-colors">Careers</Link></li>
            <li><Link href="#" className="hover:text-blue-600 transition-colors">Blog</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-wider">Support</div>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="#" className="hover:text-blue-600 transition-colors">Help Center</Link></li>
            <li><Link href="#" className="hover:text-blue-600 transition-colors">Terms</Link></li>
            <li><Link href="#" className="hover:text-blue-600 transition-colors">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold uppercase tracking-wider">Newsletter</div>
          <form className="mt-3 flex gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-md border border-black/10 dark:border-white/10 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="submit"
              className="rounded-md bg-blue-600 text-white px-3 py-2 text-sm hover:bg-blue-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4 text-xs text-black/60 dark:text-white/60 flex items-center justify-between">
          <span>© {new Date().getFullYear()} EstatePro. All rights reserved.</span>
          <span>Built with Next.js & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}

