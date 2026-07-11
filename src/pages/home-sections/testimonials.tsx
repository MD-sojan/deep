import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Testimonials() {
  // Placeholders
  const testimonials = [
    {
      quote: "Deep Sir's teaching method is very easy to understand. My son used to struggle with math, but now he is much more confident and his grades have improved significantly.",
      author: "Parent of Class 8 Student",
      role: "Sample Testimonial"
    },
    {
      quote: "The personal attention provided at the coaching centre makes a huge difference. Unlike crowded batches elsewhere, here the teacher actually knows where my child needs help.",
      author: "Parent of Class 10 Student",
      role: "Sample Testimonial"
    },
    {
      quote: "Affordable fees and great teaching quality. Deep Raj tuition is a blessing for students in Sonamura. Highly recommended for board exam preparation.",
      author: "Parent of Class 12 Student",
      role: "Sample Testimonial"
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
            What Parents <span className="text-secondary">Say</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            Hear from families who have experienced our teaching firsthand.
          </p>
          <div className="bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded-full border border-orange-200 inline-block">
            Placeholder Reviews - Update with real testimonials later
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="h-full border-none shadow-lg bg-white relative">
                <CardContent className="pt-10 pb-8 px-8">
                  <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="w-5 h-5 fill-current" />
                  </div>
                  
                  <div className="mb-6">
                    {/* Star rating placeholder */}
                    <div className="flex gap-1 mb-4 text-accent">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-600 italic leading-relaxed">
                      "{item.quote}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-auto border-t pt-4">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold font-serif text-lg">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{item.author}</h4>
                      <p className="text-xs text-muted-foreground">{item.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}