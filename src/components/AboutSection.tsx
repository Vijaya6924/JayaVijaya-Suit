import { ABOUT_HIGHLIGHTS } from '../data/collections';
import { IMAGE_REGISTRY } from '../data/imageRegistry';
import { BoutiqueImage } from './BoutiqueImage';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF7F2] border-b border-[#E6DCCB]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex items-stretch">
            <div className="w-full min-h-[340px] sm:min-h-[440px] rounded-[22px] overflow-hidden border border-[#E6DCCB] shadow-[0_14px_34px_-22px_rgba(102,86,66,0.2)] bg-white">
              <BoutiqueImage
                src={IMAGE_REGISTRY.ABOUT_ATELIER_CRAFT.src}
                alt={IMAGE_REGISTRY.ABOUT_ATELIER_CRAFT.alt}
                className="w-full h-full"
                imgClassName="object-center hover:scale-[1.03]"
                fallbackTitle="Atelier Craftsmanship"
              />
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              About Us
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Crafted with Passion, Designed with Elegance
            </h2>
            <p className="mt-5 text-[15px] leading-[1.78] text-[#7A6B57] max-w-[54ch]">
              Jaya Vijaya brings together two distinct tailoring specialties
              under one roof — intricately finished Designer Blouses for ladies
              and finely tailored Designer Suits &amp; ethnic wear for gents.
              Every piece is shaped individually around your style, fabric, and
              comfort.
            </p>

            <ul className="mt-10 pt-4 border-t border-[#E6DCCB] divide-y divide-[#E6DCCB]">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <li
                  key={item}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-base text-[#B69B71] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="font-display text-xl text-[#665642]">
                      {item}
                    </span>
                  </div>
                  <span className="w-8 h-[1.5px] bg-[#D8C19A] shrink-0" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
