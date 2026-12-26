import { useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PenLine,
  X,
} from 'lucide-react';
import {
  buildGeneralEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/boutique';
import type { DesignCatalogItem } from '../data/ladiesCollection';
import { BoutiqueImage } from './BoutiqueImage';

interface LightboxModalProps {
  design: DesignCatalogItem | null;
  items: DesignCatalogItem[];
  onClose: () => void;
  onNavigate: (next: DesignCatalogItem) => void;
  onRequestCustomEnquiry: (design: DesignCatalogItem) => void;
}

export function LightboxModal({
  design,
  items,
  onClose,
  onNavigate,
  onRequestCustomEnquiry,
}: LightboxModalProps) {
  const currentIndex = design
    ? items.findIndex((item) => item.id === design.id)
    : -1;
  const hasMultiple = items.length > 1 && currentIndex !== -1;

  useEffect(() => {
    if (!design) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onNavigate(items[(currentIndex + 1) % items.length]);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onNavigate(items[(currentIndex - 1 + items.length) % items.length]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [design, currentIndex, hasMultiple, items, onClose, onNavigate]);

  if (!design) return null;

  const handlePrev = () => {
    if (!hasMultiple) return;
    onNavigate(items[(currentIndex - 1 + items.length) % items.length]);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    onNavigate(items[(currentIndex + 1) % items.length]);
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildGeneralEnquiryMessage(
      `${design.title} (${design.category} - ${design.fabricNote})`
    )
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${design.title} design preview`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
    >
      <div
        className="fixed inset-0 bg-[#2A221A]/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-white rounded-[24px] overflow-hidden border border-[#E6DCCB] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#E6DCCB] text-[#665642] hover:bg-[#665642] hover:text-white hover:border-[#665642] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[1.75]" />
        </button>

        <div className="relative lg:col-span-7 bg-[#FAF7F2] min-h-[280px] sm:min-h-[380px] max-h-[55vh] lg:max-h-[88vh] flex items-center justify-center overflow-hidden">
          <BoutiqueImage
            src={design.image}
            alt={design.imageAlt}
            className="w-full h-full"
            imgClassName="object-contain bg-[#F5F0E8] sm:object-cover sm:object-top sm:bg-transparent"
            fallbackTitle={design.title}
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous design"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#E6DCCB] text-[#665642] hover:bg-[#665642] hover:text-white hover:border-[#665642] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next design"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#E6DCCB] text-[#665642] hover:bg-[#665642] hover:text-white hover:border-[#665642] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.5]" />
              </button>
            </>
          )}
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-y-auto bg-white">
          <div>
            <p className="text-xs tracking-[0.14em] text-[#7A6B57] font-medium uppercase">
              {design.audience} · {design.category}
              {hasMultiple ? ` · ${currentIndex + 1} / ${items.length}` : ''}
            </p>
            <h3 className="font-display text-3xl leading-[1.15] font-normal text-[#665642] mt-2 pr-8">
              {design.title}
            </h3>

            <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#7A6B57]">
              {design.detailHighlight}
            </p>

            <dl className="mt-6 pt-6 border-t border-[#E6DCCB] space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A6B57]">Craft Detail</dt>
                <dd className="text-[#665642] font-medium text-right">
                  {design.craftNote}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A6B57]">Suggested Fabric</dt>
                <dd className="text-[#665642] font-medium text-right">
                  {design.fabricNote}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#7A6B57]">Ideal Occasion</dt>
                <dd className="text-[#665642] font-medium text-right">
                  {design.occasion}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E6DCCB] space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] transition-colors"
            >
              <MessageCircle className="w-4 h-4 stroke-[2]" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onRequestCustomEnquiry(design)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D8C19A] text-[#665642] text-sm font-medium hover:bg-[#FAF7F2] transition-colors cursor-pointer"
            >
              <PenLine className="w-4 h-4 stroke-[1.5] text-[#B69B71]" />
              <span>
                {design.audience === 'Ladies'
                  ? 'Request Custom Blouse'
                  : 'Request Custom Suit'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
