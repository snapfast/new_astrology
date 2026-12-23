'use client';

import Link from 'next/link';
import { STOTRAS } from '@/lib/stotras';

interface StotraSubNavProps {
  currentPath: string;
}

const StotraSubNav = ({ currentPath }: StotraSubNavProps) => {
  const items = [
    { href: '/stotras', label: 'All Stotras & Stutis' },
    ...STOTRAS.map((item) => ({ href: item.href, label: item.shortLabel })),
  ];

  return (
    <div
      role="navigation"
      aria-label="Stotras and Stutis"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"
    >
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {items.map((item) => {
          const isActive = currentPath === item.href;
          return (
            <Link
              key={item.href}
              prefetch={true}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-label transition-all border ${
                isActive
                  ? 'bg-primary text-white border-primary font-semibold shadow-sm'
                  : 'bg-white text-on-surface border-outline/30 hover:border-primary/40 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default StotraSubNav;
