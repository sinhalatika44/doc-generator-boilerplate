'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Rocket, Building2, Wrench, ChevronRight } from 'lucide-react';
import { getNavigation } from '@/lib/navigation';
import clsx from 'clsx';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const navigation = getNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['get-started'])
  );

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const iconMap: Record<string, React.ReactNode> = {
    'get-started': <Rocket className="w-4 h-4" />,
    organize: <Building2 className="w-4 h-4" />,
    customize: <Wrench className="w-4 h-4" />,
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed left-0 top-1/2 -translate-y-1/2 z-40 p-2 bg-background-secondary border-r border-border rounded-r-lg"
      >
        <ChevronRight className="w-4 h-4 text-text-secondary" />
      </button>
    );
  }

  return (
    <aside className="w-64 bg-background-secondary dark:bg-background-secondary bg-background-light-secondary border-r border-border dark:border-border border-border-light flex flex-col h-[calc(100vh-73px)] sticky top-[73px]">
      <div className="p-4 border-b border-border dark:border-border border-border-light">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary dark:text-text-tertiary" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-8 py-2 bg-background-tertiary dark:bg-background-tertiary bg-background-light-tertiary border border-border dark:border-border border-border-light rounded-lg text-text-primary dark:text-text-primary text-text-dark-primary placeholder:text-text-tertiary dark:placeholder:text-text-tertiary placeholder:text-text-dark-tertiary focus:outline-none focus:border-primary text-sm"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-tertiary dark:text-text-tertiary bg-background dark:bg-background bg-background-light px-1.5 py-0.5 rounded border border-border dark:border-border border-border-light">
            ⌘K
          </kbd>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {navigation.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          return (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
                className="flex items-center gap-2 w-full text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors mb-2"
              >
                {iconMap[section.id] || <Rocket className="w-4 h-4" />}
                <span className="text-sm font-medium">{section.title}</span>
                <ChevronRight
                  className={clsx(
                    'w-3 h-3 ml-auto transition-transform',
                    isExpanded && 'rotate-90'
                  )}
                />
              </button>
              {isExpanded && (
                <ul className="space-y-1 ml-6">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={clsx(
                            'block px-3 py-1.5 rounded text-sm transition-colors',
                            isActive
                              ? 'bg-primary/20 text-primary font-medium'
                              : 'text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary hover:bg-background-tertiary dark:hover:bg-background-tertiary hover:bg-background-light-tertiary'
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border dark:border-border border-border-light flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-text-secondary dark:text-text-secondary text-text-dark-secondary">
          <span>🇺🇸</span>
          <span>English</span>
        </div>
        <button
          onClick={onToggle}
          className="p-1 hover:bg-background-tertiary dark:hover:bg-background-tertiary hover:bg-background-light-tertiary rounded transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-text-secondary dark:text-text-secondary text-text-dark-secondary rotate-180" />
        </button>
      </div>
    </aside>
  );
}

