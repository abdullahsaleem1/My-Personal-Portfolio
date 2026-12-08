import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/sections/Contact';
import { contactPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Abdullah Saleem. Open to full-time remote software engineering roles and collaborations.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <Navbar />
      <main className="pt-24">
        <h1 className="sr-only">Contact Abdullah Saleem</h1>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
