import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import {
  CustomDesignSection,
  type CustomDesignSelection,
} from './components/CustomDesignSection';
import { DualCollectionsSection } from './components/DualCollectionsSection';
import { EnquirySection, type EnquiryPrefill } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import type { Audience, GalleryFilter } from './data/collections';
import type { DesignCatalogItem } from './data/ladiesCollection';

export default function App() {
  const [galleryFilter, setGalleryFilter] =
    useState<GalleryFilter>('All Collections');
  const [lightboxDesign, setLightboxDesign] =
    useState<DesignCatalogItem | null>(null);
  const [lightboxItems, setLightboxItems] = useState<DesignCatalogItem[]>([]);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(
    null
  );

  const handleSelectDesign = useCallback(
    (design: DesignCatalogItem, list: DesignCatalogItem[]) => {
      setLightboxItems(list);
      setLightboxDesign(design);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxDesign(null);
  }, []);

  const handleExploreAudience = useCallback((audience: Audience) => {
    setGalleryFilter(
      audience === 'Ladies' ? 'Ladies – Blouses' : 'Gents – Suits'
    );
    const target = document.getElementById('gallery');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const scrollToEnquiry = () => {
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestCustomEnquiry = useCallback(
    (design: DesignCatalogItem) => {
      if (design.audience === 'Ladies') {
        setEnquiryPrefill({
          audience: 'Ladies',
          blouseDesign: design.title,
          blouseType: 'Customized Blouse Stitching',
          requirements: `Interested in "${design.title}" (${design.category} — ${design.craftNote}). Please share stitching timeline and measurement guidance.`,
          nonce: Date.now(),
        });
      } else {
        setEnquiryPrefill({
          audience: 'Gents',
          suitType: design.category,
          fabricPreference: design.fabricNote,
          requirements: `Interested in "${design.title}" (${design.category} — ${design.craftNote}). Please share tailoring timeline and fitting availability.`,
          nonce: Date.now(),
        });
      }
      setLightboxDesign(null);
      scrollToEnquiry();
    },
    []
  );

  const handleSendCustomBuilderToForm = useCallback(
    (selection: CustomDesignSelection) => {
      if (selection.audience === 'Ladies') {
        setEnquiryPrefill({
          audience: 'Ladies',
          blouseDesign: `${selection.primaryStyle} — ${selection.secondaryDetail}`,
          blouseType: 'Customized Blouse Stitching',
          preferredColour: selection.colour,
          requirements: [
            `Neckline: ${selection.secondaryDetail}`,
            `Sleeves: ${selection.sleeveStyle}`,
            `Fabric: ${selection.fabric}`,
            `Work / Embroidery: ${selection.embroidery}`,
          ].join(' · '),
          nonce: Date.now(),
        });
      } else {
        setEnquiryPrefill({
          audience: 'Gents',
          suitType: selection.primaryStyle,
          preferredColour: selection.colour,
          fabricPreference: selection.fabric,
          requirements: [
            `Collar / Jacket: ${selection.secondaryDetail}`,
            `Sleeve Cut: ${selection.sleeveStyle}`,
            `Detailing: ${selection.embroidery}`,
          ].join(' · '),
          nonce: Date.now(),
        });
      }
      scrollToEnquiry();
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#665642]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <DualCollectionsSection onExploreAudience={handleExploreAudience} />
        <ServicesSection />
        <GallerySection
          filter={galleryFilter}
          onFilterChange={setGalleryFilter}
          onSelectDesign={handleSelectDesign}
        />
        <CustomDesignSection
          onSendToEnquiryForm={handleSendCustomBuilderToForm}
        />
        <WhyChooseUsSection />
        <EnquirySection prefill={enquiryPrefill} />
        <ContactSection />
      </main>

      <Footer />

      <LightboxModal
        design={lightboxDesign}
        items={lightboxItems}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxDesign}
        onRequestCustomEnquiry={handleRequestCustomEnquiry}
      />
    </div>
  );
}
