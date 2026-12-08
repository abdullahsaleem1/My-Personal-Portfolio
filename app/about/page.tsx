import { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Profile from '@/components/sections/Profile';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Abdullah Saleem, a full stack software engineer building business applications, ERP systems, and AI-enabled products.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <h1 className="sr-only">About Abdullah Saleem</h1>
        <Profile />
      </main>
      <Footer />
    </>
  );
}
