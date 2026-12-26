import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  BOUTIQUE_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/boutique';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 border-b ${
          scrolled
            ? 'border-[#E6DCCB] shadow-[0_6px_24px_-14px_rgba(102,86,66,0.18)]'
            : 'border-[#E6DCCB]/85'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-[72px] md:h-[78px] flex items-center justify-between gap-6 lg:gap-8">
          {/* Exact original uploaded logo preserving proportions on pure ivory white */}
          <a
            href="#home"
            aria-label={BOUTIQUE_CONFIG.businessFullName}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A] rounded-sm"
          >
            <img
              src={BOUTIQUE_CONFIG.logoPath}
              alt="Jaya Vijaya Suit Designer official logo"
              className="h-12 sm:h-14 md:h-[60px] w-auto object-contain block"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = activeId === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A] rounded-sm ${
                    isActive
                      ? 'text-[#665642]'
                      : 'text-[#7A6B57] hover:text-[#665642]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#D8C19A] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#665642] text-white text-xs font-medium tracking-[0.02em] hover:bg-[#4E4131] shadow-[0_4px_14px_-6px_rgba(102,86,66,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-3.5 h-3.5 stroke-[2]" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E6DCCB] text-[#665642] hover:bg-[#FAF7F2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A]"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#3A3024]/35 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white border-l border-[#E6DCCB] flex flex-col justify-between p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E6DCCB]">
                <img
                  src={BOUTIQUE_CONFIG.logoPath}
                  alt="Jaya Vijaya Suit Designer official logo"
                  className="h-12 w-auto object-contain block"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6DCCB] text-[#665642] hover:bg-[#FAF7F2] transition-colors"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="mt-5 flex flex-col divide-y divide-[#E6DCCB]/75">
                {NAV_LINKS.map((link) => {
                  const id = link.href.replace('#', '');
                  const isActive = activeId === id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-3.5 transition-colors flex items-center justify-between min-h-[44px] ${
                        isActive
                          ? 'text-[#665642]'
                          : 'text-[#7A6B57] hover:text-[#665642]'
                      }`}
                    >
                      <span className="font-display text-xl">{link.label}</span>
                      {isActive && (
                        <span
                          className="w-6 h-[1.5px] rounded-full bg-[#D8C19A]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#E6DCCB] space-y-3">
              <p className="text-xs text-[#7A6B57]">
                {BOUTIQUE_CONFIG.businessFullName} · {BOUTIQUE_CONFIG.addressDisplay}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[2]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
