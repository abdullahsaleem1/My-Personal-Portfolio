import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Profile from '@/components/sections/Profile';
import Resume from '@/components/sections/Resume';
import WorkProcess from '@/components/sections/WorkProcess';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import HireMe from '@/components/sections/HireMe';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/effects/ScrollToTop';
import { profilePageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Profile />
        <Resume />
        <WorkProcess />
        <Skills />
        <Projects />
        <HireMe />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
