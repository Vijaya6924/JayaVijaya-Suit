import { Award, Gem, HeartHandshake, Palette, Ruler, Scissors } from 'lucide-react';
import { BOUTIQUE_CONFIG } from '../config/boutique';
import { WHY_CHOOSE_ITEMS } from '../data/collections';
import { Reveal } from './Reveal';

const ICON_MAP = {
  gem: Gem,
  ruler: Ruler,
  palette: Palette,
  scissors: Scissors,
  award: Award,
  heart: HeartHandshake,
};

export function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F5F0E8] border-b border-[#E6DCCB]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b border-[#E6DCCB]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] text-[#7A6B57] font-medium uppercase mb-3">
              The Jaya Vijaya Promise
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-normal text-[#665642]">
              Why Choose {BOUTIQUE_CONFIG.brandTitle}?
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#7A6B57] max-w-md">
            Thoughtful styling, accurate measurements, and careful hand finishing
            for every ladies designer blouse and gents suit created in our studio.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="group h-full bg-white border border-[#E6DCCB] rounded-[20px] p-7 shadow-[0_8px_24px_-18px_rgba(102,86,66,0.16)] hover:border-[#D8C19A] transition-colors duration-200 flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#FAF7F2] border border-[#E6DCCB] flex items-center justify-center text-[#665642] transition-colors duration-200 group-hover:bg-[#665642] group-hover:text-white group-hover:border-[#665642]">
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-normal text-[#665642]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.72] text-[#7A6B57]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
