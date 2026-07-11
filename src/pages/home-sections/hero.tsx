import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, CheckCircle2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import heroImg from '@/assets/hero.jpg';

export default function Hero() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background with pattern and gradients */}
      <div className="absolute inset-0 bg-primary z-0">
        <div className="absolute inset-0 pattern-bg opacity-30"></div>
        {/* Soft glowing orbs */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-secondary/20 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>Personal Attention. Better Learning. Better Results.</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 font-serif">
              Unlock Your Child's True <span className="text-accent relative inline-block">
                Learning Potential
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-80" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg">
              Dedicated academic support through quality home tuition and coaching centre classes at an affordable price. We build confidence, not just test scores.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button 
                onClick={scrollToContact}
                size="lg" 
                className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg h-14 px-8 rounded-full shadow-lg shadow-accent/20 group"
              >
                Book a Class
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                asChild
                size="lg" 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 h-14 px-8 rounded-full backdrop-blur-sm"
              >
                <a href="tel:+919000000000">
                  <Phone className="mr-2 h-5 w-5 text-secondary" />
                  Call Now
                </a>
              </Button>
            </div>
            
            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[
                "Affordable Fees", 
                "Personal Attention", 
                "Home Tuition Available", 
                "Coaching Centre Available"
              ].map((badge, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + (i * 0.1) }}
                  key={i} 
                  className="flex items-center gap-2 text-white/80"
                >
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0" />
                  <span className="text-sm font-medium">{badge}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-[500px] mx-auto"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-8 border-white/10 shadow-2xl">
              {/* Using generated placeholder if available, otherwise fallback gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/40 to-primary/40 mix-blend-overlay z-10 pointer-events-none"></div>
              <img 
                src={heroImg} 
                alt="Students studying happily" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%221000%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231a365d%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23fff%22%20font-family%3D%22sans-serif%22%20font-size%3D%2240%22%20text-anchor%3D%22middle%22%3EGenerating%20Image...%3C%2Ftext%3E%3C%2Fsvg%3E';
                }}
              />
            </div>
            
            {/* Floating stats cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 lg:-left-12 top-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
            >
              <div className="bg-secondary/10 p-3 rounded-full text-secondary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Expertise</p>
                <p className="font-bold text-foreground">Classes 5th-12th</p>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 lg:-right-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
            >
              <div className="bg-accent/10 p-3 rounded-full text-accent-foreground">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Location</p>
                <p className="font-bold text-foreground">Sonamura, Tripura</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-[50px] lg:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" fill="#ffffff"></path>
        </svg>
      </div>
    </section>
  );
}