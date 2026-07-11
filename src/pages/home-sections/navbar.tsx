import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Tuition Services', href: '#services' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of sticky nav
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => scrollTo('#home')}
          >
            <div className="bg-secondary text-white p-2 rounded-lg group-hover:bg-primary transition-colors">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h1 className={`font-bold text-xl leading-none tracking-tight ${isScrolled ? 'text-primary' : 'text-primary lg:text-white'}`}>
                Deep Raj
              </h1>
              <p className={`text-xs font-medium tracking-wide ${isScrolled ? 'text-secondary' : 'text-secondary lg:text-white/90'}`}>
                Tuition & Coaching
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => scrollTo(link.href)}
                    className={`text-sm font-medium hover:text-accent transition-colors ${
                      isScrolled ? 'text-foreground' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
            <Button 
              onClick={() => scrollTo('#contact')}
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold rounded-full px-6"
            >
              Book a Class
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className={`h-6 w-6 ${isScrolled ? 'text-primary' : 'text-primary sm:text-white'}`} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-2 text-foreground font-medium hover:text-secondary border-b border-border/50"
                >
                  {link.name}
                </button>
              ))}
              <Button 
                onClick={() => scrollTo('#contact')}
                className="w-full bg-secondary hover:bg-secondary/90 mt-2"
              >
                Book a Class
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
