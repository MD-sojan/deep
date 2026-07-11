import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Wallet } from 'lucide-react';

export default function Cta() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 lg:py-20 relative overflow-hidden">
      {/* Dynamic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-accent/5 to-white pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary/10 text-secondary rounded-2xl mb-6 mx-auto md:mx-0">
              <Wallet className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
              Quality Education Doesn't Have to Be <span className="text-secondary">Expensive</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              We believe that every child deserves access to excellent coaching. Our fee structure is designed to be affordable for families while maintaining the highest standard of teaching.
            </p>
          </div>
          
          <div className="shrink-0 flex justify-center w-full md:w-auto">
            <Button 
              size="lg"
              onClick={scrollToContact}
              className="h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-lg shadow-xl shadow-primary/20 group w-full sm:w-auto"
            >
              Contact for Fee Details
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}