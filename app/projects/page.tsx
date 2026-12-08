import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Projects from '@/components/sections/Projects';
import { projectsPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore my work across business applications, ERP systems, AI-enabled products, and backend integrations.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsPageSchema) }}
      />
      <Navbar />
      <main className="pt-24">
        <h1 className="sr-only">Projects by Abdullah Saleem</h1>
        <Projects />
      </main>
      <Footer />
    </>
  );
}
