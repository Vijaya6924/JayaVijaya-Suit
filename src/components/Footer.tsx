import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BOUTIQUE_CONFIG,
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
  hasConfiguredInstagram,
} from '../config/boutique';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Our Services', href: '#services' },
  { label: 'Design Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const SUIT_LINKS = [
  { label: 'Bridal & Maggam Blouses', href: '#collections' },
  { label: 'Aari & Back Neck Blouses', href: '#collections' },
  { label: 'Boat Neck & Puff Sleeves', href: '#collections' },
  { label: 'Wedding Sherwanis', href: '#collections' },
  { label: 'Kurta, Pathani & Nehru', href: '#collections' },
  { label: 'Jodhpuri & Indo-Western', href: '#collections' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());
  const hasInsta = hasConfiguredInstagram();

  return (
    <footer className="bg-white text-[#665642]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" aria-label={BOUTIQUE_CONFIG.businessFullName} className="inline-block">
              <img
                src={BOUTIQUE_CONFIG.logoPath}
                alt="Jaya Vijaya Suit Designer official logo"
                className="h-24 sm:h-28 w-auto object-contain block"
              />
            </a>
            <p className="text-sm leading-[1.78] text-[#7A6B57] max-w-sm">
              Dedicated to two specialized tailoring crafts in Eluru — ladies
              designer blouses with maggam, aari, and modern cuts, alongside
              custom gents wedding sherwanis, kurta sets, and designer suits.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-lg text-[#665642] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#7A6B57] hover:text-[#665642] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-lg text-[#665642] mb-4">
              Our Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SUIT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#7A6B57] hover:text-[#665642] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-lg text-[#665642] mb-4">
              Contact Information
            </h3>

            <ul className="space-y-2.5 text-sm text-[#7A6B57]">
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#B69B71] shrink-0" />
                <a
                  href={BOUTIQUE_CONFIG.phoneHref}
                  className="hover:text-[#665642] transition-colors"
                >
                  {BOUTIQUE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <MessageCircle className="w-3.5 h-3.5 text-[#B69B71] shrink-0" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#665642] transition-colors"
                >
                  WhatsApp: {BOUTIQUE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#B69B71] shrink-0" />
                <span>{BOUTIQUE_CONFIG.addressDisplay}</span>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#665642] text-white text-xs font-medium hover:bg-[#4E4131] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 stroke-[2]" />
                <span>WhatsApp</span>
              </a>

              {hasInsta ? (
                <a
                  href={BOUTIQUE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-1.5 text-xs text-[#665642] hover:text-[#4E4131] transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.5]" />
                  <span>Instagram</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs text-[#7A6B57] hover:text-[#665642] transition-colors"
                >
                  <Instagram className="w-4 h-4 stroke-[1.5]" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F5F0E8] border-t border-[#E6DCCB]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A6B57]">
          <p>
            &copy; {year} {BOUTIQUE_CONFIG.businessFullName}. All rights reserved.
          </p>
          <p>{BOUTIQUE_CONFIG.tagline}</p>
        </div>

        <div className="border-t border-[#E6DCCB]/80">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-4 text-center space-y-1 text-xs text-[#7A6B57]">
            <p className="tracking-[0.02em]">
              <strong className="font-medium text-[#665642]">
                Designed &amp; Developed by{' '}
                <a
                  href="mailto:infomits.team@gmail.com"
                  className="hover:text-[#4E4131] underline underline-offset-4 decoration-[#D8C19A] transition-colors"
                >
                  Infomits
                </a>
              </strong>
            </p>
            <p className="tracking-[0.01em]">
              For enquiries and website development services —{' '}
              <strong className="font-medium text-[#665642]">Contact:</strong>{' '}
              <a
                href="mailto:infomits.team@gmail.com"
                className="text-[#665642] hover:text-[#4E4131] underline underline-offset-4 decoration-[#D8C19A] transition-colors"
              >
                infomits.team@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
