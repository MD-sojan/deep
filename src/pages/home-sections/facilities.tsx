import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function Facilities() {
  const facilitiesList = [
    "Home Tuition Facility",
    "Coaching Centre Classes",
    "Personal Attention",
    "Affordable Fees",
    "Regular Classes",
    "Doubt Clearing Sessions",
    "Exam Preparation",
    "Homework Assistance",
    "Student Progress Guidance",
    "Flexible Class Timing"
  ];

  return (
    <section id="facilities" className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute inset-0 pattern-bg opacity-20"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif leading-tight">
                Everything Your Child Needs to <span className="text-accent relative inline-block">
                  Succeed
                  <svg className="absolute w-full h-2 -bottom-1 left-0 text-accent" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                  </svg>
                </span>
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                We offer a complete ecosystem of learning facilities designed to remove obstacles and make education engaging, accessible, and highly effective.
              </p>
            </motion.div>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
              {facilitiesList.map((facility, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-xl flex items-center gap-3 hover:bg-white/20 transition-colors"
                >
                  <CheckCircle className="text-secondary shrink-0 w-6 h-6" />
                  <span className="font-medium">{facility}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}