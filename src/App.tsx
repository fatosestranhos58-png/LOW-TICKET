import { BonusSection } from './components/BonusSection';
import { ClosingFooterSection } from './components/ClosingFooterSection';
import { ContentSection } from './components/ContentSection';
import { EggGallerySection } from './components/EggGallerySection';
import { FaqSection } from './components/FaqSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeroSection } from './components/HeroSection';
import { PlansSection } from './components/PlansSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--background)] text-[var(--foreground)]">
      <HeroSection />
      <ContentSection />
      <EggGallerySection />
      <BonusSection />
      <TestimonialsSection />
      <PlansSection />
      <GuaranteeSection />
      <FaqSection />
      <ClosingFooterSection />
    </main>
  );
}
