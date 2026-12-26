import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/boutique';
import type { Audience } from '../data/collections';
import { GENTS_SUIT_STYLES } from '../data/gentsCollection';
import { IMAGE_REGISTRY } from '../data/imageRegistry';
import { LADIES_BLOUSE_STYLES } from '../data/ladiesCollection';
import { BoutiqueImage } from './BoutiqueImage';
import { Reveal } from './Reveal';

interface DualCollectionsSectionProps {
  onExploreAudience: (audience: Audience) => void;
}

export function DualCollectionsSection({
  onExploreAudience,
}: DualCollectionsSectionProps) {
  return (
    <section
      id="collections"
      aria-label="Ladies and Gents Collections"
      className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
            Two Dedicated Fashion Categories
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
            Tailored Separately for Women &amp; Men
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* LADIES COLLECTION — Designer Blouses */}
          <Reveal className="flex flex-col">
            <article className="group flex flex-col h-full bg-[#FAF7F2] border border-[#E6DCCB] rounded-[24px] overflow-hidden shadow-[0_14px_34px_-24px_rgba(102,86,66,0.18)]">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6DCCB] bg-[#F5F0E8]">
                <BoutiqueImage
                  src={IMAGE_REGISTRY.COLLECTION_LADIES_BRIDAL.src}
                  alt={IMAGE_REGISTRY.COLLECTION_LADIES_BRIDAL.alt}
                  className="w-full h-full"
                  imgClassName="object-[50%_20%] group-hover:scale-[1.03]"
                  fallbackTitle="Ladies Designer Blouses"
                />
              </div>

              <div className="p-7 sm:p-9 flex flex-col flex-1">
                <div className="pb-6 border-b border-[#E6DCCB]">
                  <p className="text-xs tracking-[0.16em] text-[#7A6B57] font-medium uppercase mb-2">
                    Ladies Collection · Designer Blouses
                  </p>
                  <h3 className="font-display text-3xl sm:text-[34px] leading-[1.15] font-normal text-[#665642]">
                    Elegance in Every Detail
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-md">
                    Beautifully crafted designer blouses that bring your
                    traditional and modern fashion ideas to life.
                  </p>
                </div>

                <ul className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 flex-1">
                  {LADIES_BLOUSE_STYLES.map((style) => (
                    <li key={style}>
                      <a
                        href={buildWhatsAppUrl(
                          buildGeneralEnquiryMessage(`Ladies ${style}`)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/item flex items-center justify-between gap-2 text-sm text-[#665642] hover:text-[#4E4131] transition-colors py-1"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-[1.5px] bg-[#D8C19A] shrink-0 group-hover/item:bg-[#665642] transition-colors"
                            aria-hidden="true"
                          />
                          <span>{style}</span>
                        </span>
                        <MessageCircle className="w-3.5 h-3.5 text-[#D8C19A] opacity-0 group-hover/item:opacity-100 transition-opacity shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#E6DCCB] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreAudience('Ladies')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] shadow-[0_6px_16px_-8px_rgba(102,86,66,0.45)] transition-colors cursor-pointer"
                  >
                    <span>Explore Blouse Designs</span>
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* GENTS COLLECTION — Designer Suits */}
          <Reveal delayMs={90} className="flex flex-col">
            <article className="group flex flex-col h-full bg-[#F5F0E8] border border-[#E6DCCB] rounded-[24px] overflow-hidden shadow-[0_14px_34px_-24px_rgba(102,86,66,0.18)]">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E6DCCB] bg-[#FAF7F2]">
                <BoutiqueImage
                  src={IMAGE_REGISTRY.COLLECTION_GENTS_SHERWANI.src}
                  alt={IMAGE_REGISTRY.COLLECTION_GENTS_SHERWANI.alt}
                  className="w-full h-full"
                  imgClassName="object-[50%_18%] group-hover:scale-[1.03]"
                  fallbackTitle="Gents Designer Suits"
                />
              </div>

              <div className="p-7 sm:p-9 flex flex-col flex-1">
                <div className="pb-6 border-b border-[#E6DCCB]">
                  <p className="text-xs tracking-[0.16em] text-[#7A6B57] font-medium uppercase mb-2">
                    Gents Collection · Designer Suits
                  </p>
                  <h3 className="font-display text-3xl sm:text-[34px] leading-[1.15] font-normal text-[#665642]">
                    Designed for Timeless Style
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-md">
                    Discover sophisticated men&apos;s suits and ethnic wear,
                    customized with precision and elegance.
                  </p>
                </div>

                <ul className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 flex-1">
                  {GENTS_SUIT_STYLES.map((style) => (
                    <li key={style}>
                      <a
                        href={buildWhatsAppUrl(
                          buildGeneralEnquiryMessage(`Gents ${style}`)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/item flex items-center justify-between gap-2 text-sm text-[#665642] hover:text-[#4E4131] transition-colors py-1"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className="w-2.5 h-[1.5px] bg-[#D8C19A] shrink-0 group-hover/item:bg-[#665642] transition-colors"
                            aria-hidden="true"
                          />
                          <span>{style}</span>
                        </span>
                        <MessageCircle className="w-3.5 h-3.5 text-[#D8C19A] opacity-0 group-hover/item:opacity-100 transition-opacity shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="pt-6 border-t border-[#E6DCCB] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onExploreAudience('Gents')}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] shadow-[0_6px_16px_-8px_rgba(102,86,66,0.45)] transition-colors cursor-pointer"
                  >
                    <span>Explore Men&apos;s Suits</span>
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
