import { type FormEvent, useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import {
  buildGentsEnquiryMessage,
  buildLadiesEnquiryMessage,
  buildWhatsAppUrl,
} from '../config/boutique';
import type { Audience } from '../data/collections';
import { GENTS_SUIT_STYLES } from '../data/gentsCollection';
import { LADIES_BLOUSE_STYLES } from '../data/ladiesCollection';
import { Reveal } from './Reveal';

export interface EnquiryPrefill {
  audience: Audience;
  blouseDesign?: string;
  blouseType?: string;
  suitType?: string;
  preferredColour?: string;
  fabricPreference?: string;
  requirements?: string;
  nonce: number;
}

interface EnquirySectionProps {
  prefill: EnquiryPrefill | null;
}

export function EnquirySection({ prefill }: EnquirySectionProps) {
  const [audience, setAudience] = useState<Audience>('Ladies');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const [blouseDesign, setBlouseDesign] = useState('');
  const [blouseType, setBlouseType] = useState<string>(LADIES_BLOUSE_STYLES[0]);

  const [suitType, setSuitType] = useState<string>(GENTS_SUIT_STYLES[1]);
  const [fabricPreference, setFabricPreference] = useState('');

  const [preferredColour, setPreferredColour] = useState('');
  const [requirements, setRequirements] = useState('');

  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setAudience(prefill.audience);
    if (prefill.audience === 'Ladies') {
      if (prefill.blouseDesign) setBlouseDesign(prefill.blouseDesign);
      if (prefill.blouseType) setBlouseType(prefill.blouseType);
    } else {
      if (prefill.suitType) setSuitType(prefill.suitType);
      if (prefill.fabricPreference)
        setFabricPreference(prefill.fabricPreference);
    }
    if (prefill.preferredColour) setPreferredColour(prefill.preferredColour);
    if (prefill.requirements) setRequirements(prefill.requirements);
    setSubmittedMessage('');
    setError('');
  }, [prefill]);

  const handleAudienceChange = (next: Audience) => {
    setAudience(next);
    setSubmittedMessage('');
    setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) {
      setError('Please enter your name and phone number so we can reply.');
      return;
    }

    setError('');
    const message =
      audience === 'Ladies'
        ? buildLadiesEnquiryMessage({
            name: trimmedName,
            phone: trimmedPhone,
            blouseDesign: blouseDesign.trim() || blouseType,
            blouseType: blouseType || 'Customized Blouse Stitching',
            preferredColour: preferredColour.trim() || 'Open to suggestions',
            requirements:
              requirements.trim() ||
              'Custom ladies blouse fitting and design guidance.',
          })
        : buildGentsEnquiryMessage({
            name: trimmedName,
            phone: trimmedPhone,
            suitType: suitType || 'Customized Men’s Suits',
            preferredColour: preferredColour.trim() || 'Open to suggestions',
            fabricPreference:
              fabricPreference.trim() || 'Open to boutique fabric guidance',
            requirements:
              requirements.trim() ||
              'Custom men’s suit tailoring and fitting consultation.',
          });

    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const isLadies = audience === 'Ladies';
  const inputClass =
    'w-full rounded-xl bg-white border border-[#E6DCCB] px-4 py-3 text-sm text-[#665642] placeholder:text-[#7A6B57]/65 focus:outline-none focus:border-[#665642] focus:ring-2 focus:ring-[#D8C19A]/45 transition-colors';
  const labelClass =
    'block text-xs tracking-[0.08em] text-[#665642] font-medium mb-2';

  return (
    <section
      id="enquiry"
      aria-label="Customer Enquiry Form"
      className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
                Custom Tailoring Enquiry
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
                Start Your Ladies Blouse or Gents Suit Enquiry
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.75] text-[#7A6B57]">
                Select the category you need below. Your enquiry generates a
                clear, ready-to-send WhatsApp message tailored specifically to
                ladies designer blouses or gents designer suits.
              </p>
            </div>

            <div className="bg-[#FAF7F2] border border-[#E6DCCB] rounded-[20px] p-6 space-y-4">
              <p className="text-xs tracking-[0.14em] text-[#7A6B57] font-medium uppercase">
                Two Dedicated Forms
              </p>
              <div className="space-y-3 text-sm text-[#7A6B57] leading-[1.65]">
                <p>
                  <strong className="text-[#665642] font-medium">
                    Ladies – Designer Blouses:
                  </strong>{' '}
                  Share your blouse design reference, blouse type, colour, and
                  embroidery or neckline details.
                </p>
                <p>
                  <strong className="text-[#665642] font-medium">
                    Gents – Designer Suits:
                  </strong>{' '}
                  Share your suit type, preferred colour, fabric choice, and
                  tailoring fit requirements.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="bg-[#FAF7F2] border border-[#E6DCCB] rounded-[24px] p-6 sm:p-8 lg:p-10 shadow-[0_12px_32px_-24px_rgba(102,86,66,0.16)]">
              <div
                role="tablist"
                aria-label="Choose enquiry category"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white border border-[#E6DCCB] rounded-2xl sm:rounded-full p-1.5 mb-8"
              >
                {(['Ladies', 'Gents'] as Audience[]).map((aud) => {
                  const active = audience === aud;
                  return (
                    <button
                      key={aud}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleAudienceChange(aud)}
                      className={`px-5 py-3 rounded-xl sm:rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#665642] text-white shadow-[0_4px_12px_-6px_rgba(102,86,66,0.45)]'
                          : 'text-[#665642] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {aud === 'Ladies'
                        ? 'Ladies – Designer Blouses'
                        : 'Gents – Designer Suits'}
                    </button>
                  );
                })}
              </div>

              {submittedMessage ? (
                <div className="bg-white border border-[#D8C19A] rounded-[20px] p-6 sm:p-7 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.14em] text-[#7A6B57] font-medium uppercase">
                        {isLadies
                          ? 'Ladies Blouse Enquiry Ready'
                          : 'Gents Suit Enquiry Ready'}
                      </p>
                      <h3 className="font-display text-2xl font-normal text-[#665642] mt-1">
                        Send Your Request on WhatsApp
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedMessage('')}
                      className="text-xs text-[#665642] hover:text-[#4E4131] underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      Edit Details
                    </button>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-[1.7] text-[#665642] bg-[#FAF7F2] border border-[#E6DCCB] rounded-xl p-4 overflow-x-auto">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 stroke-[2]" />
                      <span>Open in WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#D8C19A] text-[#665642] text-sm font-medium hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#B69B71]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#B69B71]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enquiry-name" className={labelClass}>
                        Customer Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="enquiry-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {isLadies ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="ladies-blouse-design"
                            className={labelClass}
                          >
                            Blouse Design
                          </label>
                          <input
                            id="ladies-blouse-design"
                            type="text"
                            value={blouseDesign}
                            onChange={(e) => setBlouseDesign(e.target.value)}
                            placeholder="e.g. Scalloped back neck with tassels"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="ladies-blouse-type"
                            className={labelClass}
                          >
                            Blouse Type
                          </label>
                          <select
                            id="ladies-blouse-type"
                            value={blouseType}
                            onChange={(e) => setBlouseType(e.target.value)}
                            className={inputClass}
                          >
                            {LADIES_BLOUSE_STYLES.map((style) => (
                              <option key={style} value={style}>
                                {style}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="ladies-colour" className={labelClass}>
                          Preferred Colour
                        </label>
                        <input
                          id="ladies-colour"
                          type="text"
                          value={preferredColour}
                          onChange={(e) => setPreferredColour(e.target.value)}
                          placeholder="e.g. Ivory, Champagne Gold, Peach Coral"
                          className={inputClass}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="gents-suit-type"
                            className={labelClass}
                          >
                            Suit Type
                          </label>
                          <select
                            id="gents-suit-type"
                            value={suitType}
                            onChange={(e) => setSuitType(e.target.value)}
                            className={inputClass}
                          >
                            {GENTS_SUIT_STYLES.map((style) => (
                              <option key={style} value={style}>
                                {style}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="gents-colour" className={labelClass}>
                            Preferred Colour
                          </label>
                          <input
                            id="gents-colour"
                            type="text"
                            value={preferredColour}
                            onChange={(e) => setPreferredColour(e.target.value)}
                            placeholder="e.g. Ivory, Warm Beige, Deep Brown"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="gents-fabric" className={labelClass}>
                          Fabric Preference
                        </label>
                        <input
                          id="gents-fabric"
                          type="text"
                          value={fabricPreference}
                          onChange={(e) => setFabricPreference(e.target.value)}
                          placeholder="e.g. Raw Silk, Cotton Silk, Brocade"
                          className={inputClass}
                        />
                      </div>
                    </>
                  )}

                  <div>
                    <label
                      htmlFor="enquiry-requirements"
                      className={labelClass}
                    >
                      Design Requirements
                    </label>
                    <textarea
                      id="enquiry-requirements"
                      rows={4}
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder={
                        isLadies
                          ? 'Describe sleeve length, neckline style, maggam/aari embroidery, saree match, or event date.'
                          : 'Describe collar cut, jacket length, embroidery level, fit preference, or occasion date.'
                      }
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#665642] bg-[#F5F0E8] border border-[#D8C19A] rounded-xl px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#665642] text-white text-sm font-medium hover:bg-[#4E4131] shadow-[0_6px_16px_-8px_rgba(102,86,66,0.45)] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 stroke-[1.9]" />
                    <span>
                      {isLadies
                        ? 'Prepare Ladies Blouse Enquiry'
                        : 'Prepare Gents Suit Enquiry'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
