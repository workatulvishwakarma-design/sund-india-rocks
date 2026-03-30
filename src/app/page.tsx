import WebGLShowcaseSection from '@/components/sections/WebGLShowcaseSection';
import MarqueeStrip from '@/components/sections/MarqueeStrip';
import WhySGSection from '@/components/sections/WhySGSection';
import InfrastructureSection from '@/components/sections/InfrastructureSection';
import QualitySection from '@/components/sections/QualitySection';
import GlobalReachSection from '@/components/sections/GlobalReachSection';
import CollectionPreviewSection from '@/components/sections/CollectionPreviewSection';
import CTASection from '@/components/sections/CTASection';

export default function Home() {
  return (
    <>
      <WebGLShowcaseSection />
      <MarqueeStrip />
      <WhySGSection />
      <QualitySection />
      <InfrastructureSection />
      <GlobalReachSection />
      <CollectionPreviewSection />
      <CTASection />
    </>
  );
}
