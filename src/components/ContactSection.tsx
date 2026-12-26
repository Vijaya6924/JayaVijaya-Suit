import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BOUTIQUE_CONFIG,
  buildGeneralEnquiryMessage,
  buildMapsDirectionsUrl,
  buildMapsEmbedUrl,
  buildWhatsAppUrl,
  hasConfiguredAddress,
  hasConfiguredInstagram,
} from '../config/boutique';
import { Reveal } from './Reveal';

export function ContactSection() {
  const showMap = hasConfiguredAddress();
  const hasInsta = hasConfiguredInstagram();
  const whatsappHref = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              Visit &amp; Connect
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Contact {BOUTIQUE_CONFIG.brandTitle}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-md">
            {BOUTIQUE_CONFIG.hoursNote}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#E6DCCB] rounded-[24px] p-7 sm:p-10 shadow-[0_12px_32px_-22px_rgba(102,86,66,0.16)]">
            <div className="space-y-1 pb-7 border-b border-[#E6DCCB]">
              <p className="font-display text-3xl text-[#665642]">
                {BOUTIQUE_CONFIG.businessFullName}
              </p>
              <p className="text-sm text-[#7A6B57]">
                Ladies Designer Blouses &amp; Gents Designer Suits · Bespoke Tailoring in Eluru
              </p>
            </div>

            <dl className="divide-y divide-[#E6DCCB] flex-1">
              <div className="py-5 flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#B69B71] stroke-[1.75] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs tracking-[0.06em] text-[#7A6B57] mb-1">
                    Phone
                  </dt>
                  <dd className="text-base font-medium text-[#665642] tabular-nums">
                    <a
                      href={BOUTIQUE_CONFIG.phoneHref}
                      className="hover:underline underline-offset-4 transition-colors"
                    >
                      {BOUTIQUE_CONFIG.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MessageCircle className="w-4 h-4 text-[#B69B71] stroke-[1.75] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs tracking-[0.06em] text-[#7A6B57] mb-1">
                    WhatsApp
                  </dt>
                  <dd className="text-base font-medium text-[#665642] tabular-nums">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#665642] hover:text-[#4E4131] underline underline-offset-4 decoration-[#D8C19A] transition-colors"
                    >
                      {BOUTIQUE_CONFIG.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#B69B71] stroke-[1.75] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs tracking-[0.06em] text-[#7A6B57] mb-1">
                    Address
                  </dt>
                  <dd className="text-base font-medium text-[#665642]">
                    {BOUTIQUE_CONFIG.addressDisplay}
                  </dd>
                </div>
              </div>

              {hasInsta && (
                <div className="py-5 flex items-start gap-4">
                  <Instagram className="w-4 h-4 text-[#B69B71] stroke-[1.75] mt-1 shrink-0" />
                  <div>
                    <dt className="text-xs tracking-[0.06em] text-[#7A6B57] mb-1">
                      Instagram
                    </dt>
                    <dd className="text-sm font-medium text-[#665642]">
                      <a
                        href={BOUTIQUE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 decoration-[#D8C19A] hover:text-[#4E4131] transition-colors"
                      >
                        {BOUTIQUE_CONFIG.instagramUrl}
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="pt-7 border-t border-[#E6DCCB] flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#665642] text-white text-xs font-medium hover:bg-[#4E4131] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 stroke-[2]" />
                <span>WhatsApp {BOUTIQUE_CONFIG.whatsappDisplay}</span>
              </a>

              <a
                href={BOUTIQUE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D8C19A] text-[#665642] text-xs font-medium hover:bg-[#FAF7F2] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 stroke-[1.5] text-[#B69B71]" />
                <span>Call {BOUTIQUE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>

          {showMap && (
            <Reveal delayMs={100} className="lg:col-span-6 flex flex-col gap-3">
              <div className="flex-1 min-h-[360px] rounded-[24px] overflow-hidden border border-[#E6DCCB] bg-white shadow-[0_12px_32px_-22px_rgba(102,86,66,0.18)]">
                <iframe
                  title="Jaya Vijaya Designer Suit Maker — Eluru Location Map"
                  src={buildMapsEmbedUrl(BOUTIQUE_CONFIG.address)}
                  className="w-full h-full min-h-[380px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#7A6B57] px-1">
                <span>Location: {BOUTIQUE_CONFIG.address}</span>
                <a
                  href={buildMapsDirectionsUrl(BOUTIQUE_CONFIG.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#665642] font-medium hover:underline underline-offset-4 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
