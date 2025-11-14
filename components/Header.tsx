'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { label: 'Documentation', href: '/' },
    { label: 'Guides', href: '/guides' },
    { label: 'API reference', href: '/api' },
    { label: 'Changelog', href: '/changelog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/80 dark:bg-background/80 bg-background-light/80 backdrop-blur-sm border-b border-border dark:border-border border-border-light">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Leaf className="w-6 h-6 text-primary" />
          <span className="text-xl font-semibold text-text-primary dark:text-text-primary text-text-dark-primary">DocuForge</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg hover:bg-background-secondary dark:hover:bg-background-secondary hover:bg-background-light-secondary transition-colors"
            aria-label="Toggle theme"
          >
            {mounted ? (
              theme === 'dark' ? (
                <Sun className="w-5 h-5 text-text-secondary dark:text-text-secondary text-text-dark-secondary" />
              ) : (
                <Moon className="w-5 h-5 text-text-secondary dark:text-text-secondary text-text-dark-secondary" />
              )
            ) : (
              <Moon className="w-5 h-5 text-text-secondary dark:text-text-secondary text-text-dark-secondary" />
            )}
          </button>
          <Link
            href="/quickstart"
            className="px-4 py-2 bg-primary text-black rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}

