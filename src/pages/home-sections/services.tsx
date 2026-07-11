import { motion } from 'framer-motion';
import { Home, Building2, User, PenTool, BookOpen, MessageCircleQuestion } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Services() {
  const services = [
    {
      title: "Home Tuition",
      description: "Convenient learning at your own home. Personalized attention without the hassle of travel.",
      icon: <Home className="w-6 h-6" />,
      color: "bg-blue-50 text-blue-600 border-blue-200",
      delay: 0.1
    },
    {
      title: "Coaching Centre",
      description: "Structured group learning in a dedicated academic environment to foster healthy competition.",
      icon: <Building2 className="w-6 h-6" />,
      color: "bg-indigo-50 text-indigo-600 border-indigo-200",
      delay: 0.2
    },
    {
      title: "Personal Tuition",
      description: "One-on-one sessions tailored specifically to your child's pace and learning style.",
      icon: <User className="w-6 h-6" />,
      color: "bg-orange-50 text-orange-600 border-orange-200",
      delay: 0.3
    },
    {
      title: "Exam Preparation",
      description: "Targeted revision, mock tests, and strategies to maximize scores in final exams.",
      icon: <PenTool className="w-6 h-6" />,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
      delay: 0.4
    },
    {
      title: "Homework Support",
      description: "Daily assistance to ensure assignments are understood and completed correctly on time.",
      icon: <BookOpen className="w-6 h-6" />,
      color: "bg-purple-50 text-purple-600 border-purple-200",
      delay: 0.5
    },
    {
      title: "Doubt Clearing",
      description: "Special sessions dedicated entirely to answering questions and untangling difficult concepts.",
      icon: <MessageCircleQuestion className="w-6 h-6" />,
      color: "bg-rose-50 text-rose-600 border-rose-200",
      delay: 0.6
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50 relative">
      <div className="absolute top-0 left-0 w-full h-full pattern-dots-blue opacity-30 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
            Our Tuition <span className="text-secondary">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Flexible learning options designed to fit your child's needs and schedule. We provide comprehensive support for every stage of learning.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: service.delay }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 bg-white">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300 ${service.color}`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}