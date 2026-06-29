import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MenuHighlights from '@/components/MenuHighlights';
import Testimonials from '@/components/Testimonials';
import Reservation from '@/components/Reservation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <MenuHighlights />
      <Testimonials />
      <Reservation />
      <Footer />
    </main>
  );
}
