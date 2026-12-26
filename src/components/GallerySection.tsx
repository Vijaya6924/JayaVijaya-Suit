import { Eye } from 'lucide-react';
import {
  COMBINED_GALLERY_ITEMS,
  GALLERY_FILTERS,
  type GalleryFilter,
} from '../data/collections';
import { GENTS_GALLERY_ITEMS } from '../data/gentsCollection';
import {
  LADIES_GALLERY_ITEMS,
  type DesignCatalogItem,
} from '../data/ladiesCollection';
import { BoutiqueImage } from './BoutiqueImage';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  filter: GalleryFilter;
  onFilterChange: (next: GalleryFilter) => void;
  onSelectDesign: (design: DesignCatalogItem, list: DesignCatalogItem[]) => void;
}

export function GallerySection({
  filter,
  onFilterChange,
  onSelectDesign,
}: GallerySectionProps) {
  const visibleItems: DesignCatalogItem[] =
    filter === 'Ladies – Blouses'
      ? LADIES_GALLERY_ITEMS
      : filter === 'Gents – Suits'
        ? GENTS_GALLERY_ITEMS
        : COMBINED_GALLERY_ITEMS;

  return (
    <section
      id="gallery"
      aria-label="Design Gallery"
      className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              Design Gallery
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Blouses &amp; Men&apos;s Suits Showcase
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-xl">
              Explore dedicated photography of handcrafted ladies designer
              blouses alongside tailored gents suits and ethnic wear. Select any
              design to inspect details up close.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="inline-flex flex-wrap items-center gap-2 bg-[#FAF7F2] border border-[#E6DCCB] rounded-full p-1.5 w-fit"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#665642] text-white shadow-[0_4px_12px_-6px_rgba(102,86,66,0.45)]'
                      : 'text-[#665642] hover:bg-white/80'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 55}>
              <article className="group h-full flex flex-col bg-white border border-[#E6DCCB] rounded-[20px] overflow-hidden shadow-[0_10px_28px_-22px_rgba(102,86,66,0.2)] hover:border-[#D8C19A] transition-colors duration-200">
                <button
                  type="button"
                  onClick={() => onSelectDesign(item, visibleItems)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative block w-full overflow-hidden bg-[#FAF7F2] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D8C19A]"
                >
                  <BoutiqueImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`${item.aspectClass} w-full`}
                    imgClassName="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={item.title}
                  />
                  <div className="absolute inset-0 bg-[#3A3024]/0 group-hover:bg-[#3A3024]/22 transition-colors duration-300 flex items-end justify-end p-4">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 text-[#665642] text-xs font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                      <Eye className="w-3.5 h-3.5 text-[#B69B71] stroke-[1.75]" />
                      <span>View Design</span>
                    </span>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#7A6B57] font-medium uppercase">
                      {item.audience} · {item.category}
                    </p>
                    <h3 className="font-display text-xl leading-[1.22] font-normal text-[#665642] mt-1.5">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#7A6B57]">
                      {item.craftNote}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E6DCCB] flex items-center justify-between text-[11px] text-[#7A6B57]">
                    <span className="truncate pr-2">{item.fabricNote}</span>
                    <button
                      type="button"
                      onClick={() => onSelectDesign(item, visibleItems)}
                      className="text-[#665642] font-medium hover:underline underline-offset-4 shrink-0 cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
