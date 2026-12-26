import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../config/boutique';
import { HERO_VIDEO_CONFIG } from '../data/imageRegistry';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === 'undefined') return;

    video.defaultMuted = true;
    video.muted = true;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncPlayback = () => {
      if (motionQuery.matches) {
        video.pause();
      } else {
        video.muted = true;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay may be deferred until user interaction on strict power-saving modes.
          });
        }
      }
    };

    syncPlayback();
    motionQuery.addEventListener('change', syncPlayback);
    return () => motionQuery.removeEventListener('change', syncPlayback);
  }, []);

  return (
    <section
      id="home"
      aria-label="Jaya Vijaya Designer Collections Showroom"
      className="relative w-full min-h-[78vh] sm:min-h-[84vh] lg:min-h-[calc(100vh-78px)] max-h-[960px] flex flex-col justify-between overflow-hidden bg-[#2C241B] border-b border-[#E6DCCB]"
    >
      {/* Exact Uploaded Luxury Boutique Showroom Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={HERO_VIDEO_CONFIG.posterSrc}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 w-full h-full object-cover object-center"
      >
        <source src={HERO_VIDEO_CONFIG.mp4Src} type="video/mp4" />
      </video>

      {/* Subtle warm transparent overlay preserving bright chandeliers & embroidered details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A221A]/42 via-[#2A221A]/32 to-[#2A221A]/58"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(42,34,26,0.34)_0%,rgba(42,34,26,0.08)_58%,rgba(42,34,26,0.32)_100%)]"
      />

      {/* Centered Editorial Hero Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 text-center flex flex-col items-center">
          <img
            src={BOUTIQUE_CONFIG.logoPath}
            alt="Jaya Vijaya Suit Designer official logo"
            className="animate-hero-text w-40 sm:w-48 md:w-56 h-auto object-contain mb-5 sm:mb-6 drop-shadow-[0_6px_24px_rgba(20,14,8,0.55)]"
          />

          <div className="animate-hero-text flex items-center gap-4 mb-4">
            <span
              className="hidden sm:block w-10 h-px bg-[#D8C19A]/85"
              aria-hidden="true"
            />
            <p className="text-[11px] sm:text-xs tracking-[0.26em] text-[#F5F0E8] font-medium uppercase">
              JAYA VIJAYA – DESIGNER COLLECTIONS
            </p>
            <span
              className="hidden sm:block w-10 h-px bg-[#D8C19A]/85"
              aria-hidden="true"
            />
          </div>

          <h1 className="animate-hero-text-delay font-display text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.08] font-normal text-white tracking-[-0.01em] max-w-[16ch] drop-shadow-[0_4px_24px_rgba(24,18,12,0.32)]">
            Elegance Crafted to Perfection
          </h1>

          <p className="animate-hero-text-delay-2 mt-6 text-[15px] sm:text-[17px] leading-[1.78] text-[#FAF7F2]/95 max-w-[54ch] drop-shadow-[0_2px_12px_rgba(24,18,12,0.28)]">
            Discover beautifully designed blouses for women and sophisticated
            ethnic suits for men. Crafted with creativity, designed with
            elegance.
          </p>

          <div className="animate-hero-text-delay-2 mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#collections"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D8C19A] text-[#3A3024] text-sm font-medium tracking-[0.02em] hover:bg-[#E6D3B3] shadow-[0_10px_28px_-10px_rgba(24,18,12,0.45)] transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A221A]"
            >
              Explore Collections
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-white/12 backdrop-blur-[4px] border border-[#F5F0E8]/70 text-white text-sm font-medium tracking-[0.02em] hover:bg-white hover:text-[#665642] hover:border-white transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C19A]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Showroom Strip */}
      <div className="relative z-10 border-t border-[#D8C19A]/35 bg-[#2A221A]/30 backdrop-blur-[3px]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-[0.12em] text-[#F5F0E8]/90">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-1.5 uppercase text-[11px]">
            <span>Ladies Designer Blouses</span>
            <span className="text-[#D8C19A]" aria-hidden="true">
              ·
            </span>
            <span>Gents Designer Suits</span>
            <span className="hidden md:inline text-[#D8C19A]" aria-hidden="true">
              ·
            </span>
            <span className="hidden md:inline">Bespoke Tailoring · Eluru</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#F5F0E8]/90 hover:text-[#D8C19A] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5 stroke-[1.75]" />
          </a>
        </div>
      </div>
    </section>
  );
}
