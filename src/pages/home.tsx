import Navbar from './home-sections/navbar';
import Hero from './home-sections/hero';
import About from './home-sections/about';
import Services from './home-sections/services';
import Facilities from './home-sections/facilities';
import WhyChooseUs from './home-sections/why-choose-us';
import Cta from './home-sections/cta';
import Testimonials from './home-sections/testimonials';
import Contact from './home-sections/contact';
import Footer from './home-sections/footer';
import WhatsAppButton from './home-sections/whatsapp-button';
import { useEffect } from 'react';

export default function Home() {
  // Update document title and meta description for SEO
  useEffect(() => {
    document.title = "Deep Raj Tuition & Coaching | Sonamura, Tripura";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Quality Home Tuition & Coaching by Deep Raj in Sonamura, Tripura. Personal attention, affordable fees, and proven results for your child\'s future.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Quality Home Tuition & Coaching by Deep Raj in Sonamura, Tripura. Personal attention, affordable fees, and proven results for your child\'s future.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Facilities />
        <WhyChooseUs />
        <Cta />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
