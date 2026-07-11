import { motion } from 'framer-motion';
import { Target, Banknote, Lightbulb, Focus, Users, Award, TrendingUp, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function WhyChooseUs() {
  const highlights = [
    {
      icon: <Target className="w-6 h-6 text-primary" />,
      title: "Personal Attention",
      desc: "Every student gets the individual focus they need to thrive."
    },
    {
      icon: <Banknote className="w-6 h-6 text-primary" />,
      title: "Affordable Pricing",
      desc: "Quality education that fits your family's budget."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-primary" />,
      title: "Easy Teaching Method",
      desc: "Simplifying complex concepts for better understanding."
    },
    {
      icon: <Focus className="w-6 h-6 text-primary" />,
      title: "Focused Learning",
      desc: "Distraction-free environment geared towards results."
    }
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            The Deep Raj Difference
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
            Why Choose <span className="text-secondary">Us?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We don't just teach syllabus; we build a strong foundation for lifelong learning.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Highlights */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-serif mb-6 flex items-center gap-2">
              <Award className="text-accent w-7 h-7" /> Premium Learning Experience
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-secondary/30 hover:shadow-md transition-all group"
                >
                  <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Counters */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-secondary mb-1">100%</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Learning Focus</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-secondary mb-1">Personal</span>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Guidance</span>
              </div>
            </div>
          </div>

          {/* Track Record (Placeholders) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-white rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="text-accent w-6 h-6" />
                <h3 className="text-2xl font-bold font-serif">Proven Track Record</h3>
              </div>
              
              <div className="bg-yellow-500/20 text-yellow-200 text-xs font-medium px-3 py-1 rounded-full inline-block mb-8 border border-yellow-500/30">
                Note: Sample figures. Update with real data.
              </div>

              <div className="mb-8">
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-5xl font-extrabold text-white">120+</span>
                  <span className="text-primary-foreground/70 pb-1 font-medium">Students Taught</span>
                </div>
                <p className="text-sm text-primary-foreground/60">Helping students achieve their best across all subjects.</p>
              </div>

              <div className="space-y-4">
                <p className="font-semibold text-white/90 mb-2">Recent Exam Performance (Sample)</p>
                
                <div className="space-y-3">
                  <div className="bg-white/10 rounded-lg p-4 flex items-center justify-between border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-accent"></div>
                      <span className="font-medium">First Division</span>
                    </div>
                    <span className="font-bold text-xl">45%</span>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4 flex items-center justify-between border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-secondary"></div>
                      <span className="font-medium">Second Division</span>
                    </div>
                    <span className="font-bold text-xl">40%</span>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4 flex items-center justify-between border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
                      <span className="font-medium">Third Division</span>
                    </div>
                    <span className="font-bold text-xl">15%</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}