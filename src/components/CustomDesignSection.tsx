import { useState } from 'react';
import { ArrowDownRight, MessageCircle, RotateCcw } from 'lucide-react';
import { buildCustomBriefMessage, buildWhatsAppUrl } from '../config/boutique';
import { COLOUR_SWATCHES, type Audience } from '../data/collections';
import { GENTS_CUSTOM_PRESET } from '../data/gentsCollection';
import { LADIES_CUSTOM_PRESET } from '../data/ladiesCollection';
import { Reveal } from './Reveal';

export interface CustomDesignSelection {
  audience: Audience;
  primaryStyle: string;
  secondaryDetail: string;
  sleeveStyle: string;
  fabric: string;
  colour: string;
  embroidery: string;
}

interface CustomDesignSectionProps {
  onSendToEnquiryForm: (selection: CustomDesignSelection) => void;
}

function getDefaultsForAudience(audience: Audience): CustomDesignSelection {
  const preset =
    audience === 'Ladies' ? LADIES_CUSTOM_PRESET : GENTS_CUSTOM_PRESET;
  return {
    audience,
    primaryStyle: preset.primaryStyles[0],
    secondaryDetail: preset.secondaryDetails[0],
    sleeveStyle: preset.sleeveStyles[0],
    fabric: preset.fabrics[0],
    colour: COLOUR_SWATCHES[0].name,
    embroidery: preset.embroideries[0],
  };
}

export function CustomDesignSection({
  onSendToEnquiryForm,
}: CustomDesignSectionProps) {
  const [selection, setSelection] = useState<CustomDesignSelection>(() =>
    getDefaultsForAudience('Ladies')
  );

  const preset =
    selection.audience === 'Ladies' ? LADIES_CUSTOM_PRESET : GENTS_CUSTOM_PRESET;
  const isLadies = selection.audience === 'Ladies';

  const switchAudience = (next: Audience) => {
    setSelection(getDefaultsForAudience(next));
  };

  const resetCurrent = () => {
    setSelection(getDefaultsForAudience(selection.audience));
  };

  const whatsappUrl = buildWhatsAppUrl(buildCustomBriefMessage(selection));

  const renderChipGroup = (
    label: string,
    options: readonly string[],
    activeValue: string,
    onSelect: (val: string) => void
  ) => (
    <div className="space-y-3">
      <p className="text-xs tracking-[0.14em] text-[#665642] font-medium uppercase">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option === activeValue;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#665642] border-[#665642] text-white shadow-[0_4px_12px_-6px_rgba(102,86,66,0.4)]'
                  : 'bg-white border-[#E6DCCB] text-[#665642] hover:border-[#D8C19A] hover:bg-[#FAF7F2]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="custom-design"
      aria-label="Custom Design Studio"
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              Custom Design Studio
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Plan Your Bespoke Blouse or Men&apos;s Suit
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57]">
              Choose your preferred silhouette, neckline or collar, sleeves,
              fabric, colour, and work style to build an instant consultation
              brief for our tailoring team.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select customization category"
            className="inline-flex items-center gap-1.5 bg-white border border-[#E6DCCB] rounded-full p-1.5 w-fit"
          >
            {(['Ladies', 'Gents'] as Audience[]).map((aud) => {
              const active = selection.audience === aud;
              return (
                <button
                  key={aud}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchAudience(aud)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#665642] text-white'
                      : 'text-[#665642] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {aud === 'Ladies' ? 'Ladies – Blouses' : 'Gents – Suits'}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-7 bg-white border border-[#E6DCCB] rounded-[24px] p-6 sm:p-8 lg:p-10 space-y-7 shadow-[0_12px_32px_-24px_rgba(102,86,66,0.16)]">
            {renderChipGroup(
              isLadies ? 'Blouse Style' : 'Suit Type',
              preset.primaryStyles,
              selection.primaryStyle,
              (primaryStyle) => setSelection((s) => ({ ...s, primaryStyle }))
            )}

            {renderChipGroup(
              isLadies ? 'Neckline Design' : 'Collar / Jacket Style',
              preset.secondaryDetails,
              selection.secondaryDetail,
              (secondaryDetail) =>
                setSelection((s) => ({ ...s, secondaryDetail }))
            )}

            {renderChipGroup(
              isLadies ? 'Sleeve Pattern' : 'Sleeve Cut',
              preset.sleeveStyles,
              selection.sleeveStyle,
              (sleeveStyle) => setSelection((s) => ({ ...s, sleeveStyle }))
            )}

            {renderChipGroup(
              'Fabric Preference',
              preset.fabrics,
              selection.fabric,
              (fabric) => setSelection((s) => ({ ...s, fabric }))
            )}

            <div className="space-y-3">
              <p className="text-xs tracking-[0.14em] text-[#665642] font-medium uppercase">
                Colour Preference
              </p>
              <div className="flex flex-wrap gap-2.5">
                {COLOUR_SWATCHES.map((swatch) => {
                  const isActive = selection.colour === swatch.name;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() =>
                        setSelection((s) => ({ ...s, colour: swatch.name }))
                      }
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F5F0E8] border-[#665642] text-[#665642]'
                          : 'bg-white border-[#E6DCCB] text-[#7A6B57] hover:border-[#D8C19A] hover:text-[#665642]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#665642]/20 shrink-0"
                        style={{ backgroundColor: swatch.swatch }}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {renderChipGroup(
              isLadies ? 'Embroidery / Work' : 'Detailing / Work',
              preset.embroideries,
              selection.embroidery,
              (embroidery) => setSelection((s) => ({ ...s, embroidery }))
            )}
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-[#E6DCCB] rounded-[24px] overflow-hidden shadow-[0_14px_36px_-22px_rgba(102,86,66,0.2)]">
              <div className="bg-[#F5F0E8] border-b border-[#E6DCCB] px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-[#7A6B57] font-medium uppercase">
                    {isLadies
                      ? 'Ladies Designer Blouse Brief'
                      : 'Gents Designer Suit Brief'}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[26px] leading-[1.2] font-normal text-[#665642] mt-1.5">
                    {selection.primaryStyle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetCurrent}
                  aria-label="Reset selections"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#E6DCCB] text-[#7A6B57] hover:text-[#665642] hover:border-[#D8C19A] transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              <dl className="px-6 sm:px-8 py-6 divide-y divide-[#E6DCCB] text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">Category</dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {isLadies ? 'Ladies – Blouses' : 'Gents – Suits'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">
                    {isLadies ? 'Neckline' : 'Collar / Jacket'}
                  </dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {selection.secondaryDetail}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">
                    {isLadies ? 'Sleeve Pattern' : 'Sleeve Cut'}
                  </dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {selection.sleeveStyle}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">Fabric</dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {selection.fabric}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">Colour</dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {selection.colour}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#7A6B57]">
                    {isLadies ? 'Work / Embroidery' : 'Detailing'}
                  </dt>
                  <dd className="text-[#665642] font-medium text-right">
                    {selection.embroidery}
                  </dd>
                </div>
              </dl>

              <div className="px-6 sm:px-8 pb-7 pt-2 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] shadow-[0_6px_16px_-8px_rgba(102,86,66,0.45)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 stroke-[2]" />
                  <span>Send Brief on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSendToEnquiryForm(selection)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D8C19A] text-[#665642] text-sm font-medium hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <span>Prefill Enquiry Form</span>
                  <ArrowDownRight className="w-4 h-4 text-[#B69B71] stroke-[1.75]" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
