import { motion } from 'framer-motion';
import { BookOpenCheck, BrainCircuit, HeartHandshake, Target } from 'lucide-react';
import teacherImg from '@/assets/teacher.jpg';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square max-w-[450px] mx-auto lg:mx-0">
              {/* Decorative elements behind image */}
              <div className="absolute -inset-4 bg-secondary/10 rounded-[2rem] transform -rotate-3"></div>
              <div className="absolute -inset-4 bg-accent/10 rounded-[2rem] transform rotate-3"></div>
              
              <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img 
                  src={teacherImg} 
                  alt="Deep Raj - Tuition Teacher" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Deep+Raj&size=512&background=0D1B2A&color=fff&font-size=0.33';
                  }}
                />
              </div>

              {/* Years Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/5 p-3 rounded-xl text-primary font-bold text-3xl font-serif">
                    100%
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Commitment</p>
                    <p className="text-xs text-muted-foreground">to student success</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-semibold mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              About Your Teacher
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-serif">
              Meet Your Teacher – <span className="text-primary">Deep Raj</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground mb-8 text-lg">
              <p>
                Hello! I am Deep Raj, a dedicated tuition teacher based in Sonamura, Tripura. My mission is simple: to help students understand concepts clearly, improve their academic performance, and build the confidence they need to succeed.
              </p>
              <p>
                I believe that every student learns differently. That's why I focus on providing personal guidance rather than just having students memorize textbook answers. Whether it's home tuition or classes at the coaching centre, I create a comfortable environment where students aren't afraid to ask questions.
              </p>
              <p>
                When a child struggles with a subject, it's rarely about their capability—it's usually about how the subject is being taught. With regular practice, concept-based learning, and patience, I help turn weak subjects into strengths.
              </p>
            </div>
            
            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              {[
                { icon: <HeartHandshake className="w-5 h-5" />, text: "Student-Friendly Teaching" },
                { icon: <BrainCircuit className="w-5 h-5" />, text: "Concept-Based Learning" },
                { icon: <Target className="w-5 h-5" />, text: "Personal Guidance" },
                { icon: <BookOpenCheck className="w-5 h-5" />, text: "Regular Practice" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="bg-primary/5 text-primary p-2 rounded-lg">
                    {item.icon}
                  </div>
                  <span className="font-semibold text-sm text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}