import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PAYHIP_CHECKOUT_URL } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#system', label: 'System' },
  { href: '#quick-start-guide', label: 'Quick-Start Guide' },
  { href: '#demo', label: 'Demo' },
  { href: '#pricing', label: 'Pricing' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#173D33]/97 backdrop-blur-sm border-b border-[#285247]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-[1.4rem] font-medium tracking-tight text-[#F7F5EF] whitespace-nowrap shrink-0"
        >
          PrepProfit
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#F7F5EF]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F7F5EF] hover:underline underline-offset-4 decoration-[#C29A61] decoration-1 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PAYHIP_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#C29A61] px-4 py-2 text-[13px] font-semibold text-[#102B24] hover:bg-[#CFA972] btn-lift whitespace-nowrap shrink-0"
          >
            Get PrepProfit
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#285247] bg-[#102B24] text-[#F7F5EF] hover:border-[#C29A61] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#285247] bg-[#102B24] px-5 py-5 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-[15px] font-medium text-[#F7F5EF]/90 hover:text-[#C29A61] border-b border-[#285247]/70 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PAYHIP_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex items-center justify-center rounded-sm bg-[#C29A61] px-4 py-3 text-[14px] font-semibold text-[#102B24] hover:bg-[#CFA972] transition-colors"
          >
            Get PrepProfit — $29
          </a>
        </nav>
      )}
    </header>
  );
}
