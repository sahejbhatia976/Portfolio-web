import { Navbar }             from '@/components/layout/Navbar';
import { Footer }             from '@/components/layout/Footer';
import { HeroSection }        from '@/components/sections/HeroSection';
import { ProjectsSection }    from '@/components/sections/ProjectsSection';
import { ExperienceSection }  from '@/components/sections/ExperienceSection';
import { StackSection }       from '@/components/sections/StackSection';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { ContactSection }     from '@/components/sections/ContactSection';

/**
 * Portfolio Page — assembles all sections in order.
 */
export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <StackSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
