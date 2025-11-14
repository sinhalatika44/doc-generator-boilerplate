'use client';

import { useEffect, useState } from 'react';
import { TOCItem } from '@/lib/toc';
import clsx from 'clsx';

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -66%' }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside className="w-64 hidden xl:block sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto pt-8">
      <div className="pl-8">
        <h2 className="text-sm font-semibold text-text-secondary mb-4">
          On this page
        </h2>
        <nav className="space-y-1">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={clsx(
                'block py-1 text-sm transition-colors',
                item.level === 1 && 'pl-0',
                item.level === 2 && 'pl-4',
                item.level === 3 && 'pl-8',
                item.level === 4 && 'pl-12',
                activeId === item.id
                  ? 'text-primary border-l-2 border-primary pl-3 -ml-2'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              {item.text}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

