'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white hover:text-gray-100 transition">
            Portfolio
          </Link>
          <div className="flex gap-8">
            <Link
              href="/"
              className={`transition ${
                isActive('/') ? 'text-white font-bold border-b-2 border-white' : 'text-gray-100 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`transition ${
                isActive('/about') ? 'text-white font-bold border-b-2 border-white' : 'text-gray-100 hover:text-white'
              }`}
            >
              About
            </Link>
            <Link
              href="/projects"
              className={`transition ${
                isActive('/projects') ? 'text-white font-bold border-b-2 border-white' : 'text-gray-100 hover:text-white'
              }`}
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className={`transition ${
                isActive('/contact') ? 'text-white font-bold border-b-2 border-white' : 'text-gray-100 hover:text-white'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
