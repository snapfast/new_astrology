'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getGroupedStotras, STOTRAS } from '@/lib/stotras';

interface StotraSubNavProps {
  currentPath: string;
}

const { stotrams, stutis, all } = getGroupedStotras();

const StotraSubNav = ({ currentPath }: StotraSubNavProps) => {
  const pathname = usePathname();
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const activeStotra = all.find((item) => item.href === currentPath);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    if (pathname !== href) {
      setPendingHref(href);
    }
  };

  const pillClass = (href: string) => {
    const isActive = currentPath === href;
    const isPending = pendingHref === href;
    return `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-label transition-all border whitespace-nowrap active:scale-95 ${
      isPending
        ? 'bg-primary/90 text-white border-primary font-semibold shadow-sm'
        : isActive
          ? 'bg-primary text-white border-primary font-semibold shadow-sm'
          : 'bg-surface-container-lowest text-on-surface border-outline/25 hover:border-primary/40 hover:bg-primary/5 hover:text-primary'
    }`;
  };

  return (
    <div
      role="navigation"
      aria-label="Stotras and Stutis"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"
    >
      <div className="bg-white border border-outline/20 rounded-2xl px-3.5 py-2.5 shadow-sm space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-outline/10">
          <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-[11px] font-label text-on-surface/65">
            <Link
              href="/"
              onClick={() => handleNavClick('/')}
              className="hover:text-primary transition-colors"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            {activeStotra ? (
              <>
                <Link
                  href="/stotras"
                  onClick={() => handleNavClick('/stotras')}
                  className="hover:text-primary transition-colors"
                >
                  Stotras &amp; Stutis
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-on-surface">{activeStotra.navLabel}</span>
              </>
            ) : (
              <span className="font-semibold text-on-surface">
                Stotras &amp; Stutis ({STOTRAS.length})
              </span>
            )}
          </nav>

          <Link
            href="/stotras"
            prefetch={true}
            onClick={() => handleNavClick('/stotras')}
            aria-current={currentPath === '/stotras' ? 'page' : undefined}
            className={pillClass('/stotras')}
          >
            <span>All Stotras &amp; Stutis ({STOTRAS.length})</span>
            {pendingHref === '/stotras' && (
              <span className="inline-block w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" aria-hidden="true" />
            )}
          </Link>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-label uppercase tracking-wider text-on-surface/60 w-14 shrink-0">
              Stotras
            </span>
            {stotrams.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => handleNavClick(item.href)}
                aria-current={currentPath === item.href ? 'page' : undefined}
                className={pillClass(item.href)}
              >
                <span>{item.navLabel}</span>
                {pendingHref === item.href && (
                  <span className="inline-block w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" aria-hidden="true" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-label uppercase tracking-wider text-on-surface/60 w-14 shrink-0">
              Stutis
            </span>
            {stutis.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => handleNavClick(item.href)}
                aria-current={currentPath === item.href ? 'page' : undefined}
                className={pillClass(item.href)}
              >
                <span>{item.navLabel}</span>
                {pendingHref === item.href && (
                  <span className="inline-block w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" aria-hidden="true" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StotraSubNav;
