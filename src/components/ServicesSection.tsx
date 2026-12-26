import { MessageCircle } from 'lucide-react';
import {
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/boutique';
import { SERVICES } from '../data/collections';
import { BoutiqueImage } from './BoutiqueImage';
import { Reveal } from './Reveal';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              Our Services
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Two Dedicated Tailoring Disciplines
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-md">
            Expert craftsmanship dedicated separately to Ladies Designer Blouses
            and Gents Designer Suits.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {SERVICES.map((service, index) => (
            <Reveal
              key={service.id}
              delayMs={index * 90}
              className="flex flex-col h-full group"
            >
              <article className="flex flex-col sm:flex-row h-full bg-white border border-[#E6DCCB] rounded-[22px] overflow-hidden shadow-[0_12px_32px_-22px_rgba(102,86,66,0.18)] transition-all duration-300 hover:border-[#D8C19A] hover:shadow-[0_18px_38px_-22px_rgba(102,86,66,0.24)]">
                <div className="sm:w-[46%] aspect-[3/4] sm:aspect-auto min-h-[280px] overflow-hidden border-b sm:border-b-0 sm:border-r border-[#E6DCCB] shrink-0">
                  <BoutiqueImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full"
                    imgClassName="object-top group-hover:scale-[1.04]"
                    fallbackTitle={service.title}
                  />
                </div>

                <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs tracking-[0.12em] text-[#7A6B57] font-medium uppercase mb-1.5">
                      {service.number} · {service.audience}
                    </p>
                    <h3 className="font-display text-[28px] leading-tight font-normal text-[#665642] mb-3">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-[1.68] text-[#7A6B57] mb-5">
                      {service.subtitle}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[#E6DCCB] mb-8">
                      {service.offerings.map((offering) => (
                        <li
                          key={offering}
                          className="text-sm text-[#665642] flex items-center gap-3"
                        >
                          <span
                            className="w-3 h-[1.5px] bg-[#D8C19A] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{offering}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      buildGeneralEnquiryMessage(service.whatsappTopic)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white border border-[#D8C19A] text-[#665642] text-xs font-medium hover:bg-[#665642] hover:text-white hover:border-[#665642] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
