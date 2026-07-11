import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const contactFormSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  studentClass: z.string().min(1, 'Please enter the student\'s class'),
  phoneNumber: z.string().regex(/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number'),
  tuitionType: z.enum(['home', 'coaching'], {
    required_error: 'Please select a tuition type',
  }),
  message: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      studentClass: '',
      phoneNumber: '',
      tuitionType: undefined,
      message: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Form data:', data);
      setIsSubmitting(false);
      setIsSuccess(true);
      toast({
        title: "Enquiry Sent Successfully",
        description: "We will get back to you shortly.",
        variant: "default",
      });
      form.reset();
      
      // Reset success state after a few seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">
                Start Learning With <span className="text-primary">Deep Raj</span> Today
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ready to boost your child's academic performance? Get in touch with us to discuss fees, batch timings, and availability.
              </p>
            </div>

            <div className="space-y-6">
              <motion.a 
                href="tel:+919000000000"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
              >
                <div className="bg-primary/10 text-primary p-3 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Call Us</p>
                  <p className="text-lg font-semibold text-foreground">+91 90000 00000</p>
                </div>
              </motion.a>

              <motion.a 
                href="mailto:contact@deeprajtuition.in"
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
              >
                <div className="bg-secondary/10 text-secondary p-3 rounded-xl group-hover:bg-secondary group-hover:text-white transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Email Us</p>
                  <p className="text-lg font-semibold text-foreground">contact@deeprajtuition.in</p>
                </div>
              </motion.a>

              <motion.div 
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
              >
                <div className="bg-accent/10 text-accent-foreground p-3 rounded-xl group-hover:bg-accent group-hover:text-white transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                  <p className="text-lg font-semibold text-foreground">Sonamura, Tripura</p>
                  <p className="text-sm text-muted-foreground mt-1">Available for Home Tuition & at Coaching Centre</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100">
              
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 flex flex-col items-center justify-center text-center h-full"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Enquiry Sent!</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Thank you for reaching out. Deep Raj will contact you shortly to discuss your tuition needs.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-8 rounded-full"
                    onClick={() => setIsSuccess(false)}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold font-serif mb-6 border-b pb-4">Send an Enquiry</h3>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      
                      <div className="grid sm:grid-cols-2 gap-5">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Parent / Student Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} className="h-12 rounded-xl bg-gray-50 border-gray-200" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phoneNumber"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="9000000000" {...field} className="h-12 rounded-xl bg-gray-50 border-gray-200" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <FormField
                          control={form.control}
                          name="studentClass"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Student Class</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., Class 10" {...field} className="h-12 rounded-xl bg-gray-50 border-gray-200" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="tuitionType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Tuition Type</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-gray-200">
                                    <SelectValue placeholder="Select type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="home">Home Tuition</SelectItem>
                                  <SelectItem value="coaching">Coaching Centre</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Requirements (Optional)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Any specific subjects or concerns?" 
                                className="resize-none min-h-[120px] rounded-xl bg-gray-50 border-gray-200" 
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full h-14 text-lg rounded-xl font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                            Sending...
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            Send Enquiry <Send className="w-5 h-5 ml-1" />
                          </span>
                        )}
                      </Button>
                    </form>
                  </Form>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}