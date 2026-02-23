import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ShortFormSection from '@/components/ShortFormSection';
import LongFormSection from '@/components/LongFormSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ShortFormSection />
      <LongFormSection />
      <ContactSection />
    </div>
  );
};

export default Index;