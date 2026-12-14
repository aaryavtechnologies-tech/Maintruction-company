"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitInquiry } from "@/app/(public)/contact/actions";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setError(null);
    const result = await submitInquiry(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
    }
    setIsSubmitting(false);
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Get In Touch
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Contact <span className="text-primary">Maintructioncompany</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We provide comprehensive home improvement and maintenance services including plumbing, electrical, carpentry, AC servicing, painting, and civil work.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-gray-100">
              <h3 className="font-heading text-2xl font-bold mb-8 text-foreground">Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Office Address</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      65 Titanium City Centre Mall,<br />
                      Ahmedabad, Gujarat, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Phone Number</h4>
                    <a href="tel:+917976033847" className="text-muted-foreground hover:text-accent transition-colors">
                      +91 7976033847
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Email Address</h4>
                    <a href="mailto:info@maintruction.com" className="text-muted-foreground hover:text-accent transition-colors">
                      info@maintruction.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Business Hours</h4>
                    <p className="text-muted-foreground">
                      Mon - Sat: 9:00 AM - 7:00 PM<br />
                      <span className="text-accent font-medium mt-1 inline-block">24/7 Emergency Support Available</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <div className="mt-10">
                <a
                  href="https://wa.me/917976033847"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ className: "w-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 h-14 text-lg font-bold shadow-lg shadow-[#25D366]/20" })}
                >
                  <MessageCircle size={22} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-gray-100"
          >
            <h3 className="font-heading text-2xl font-bold mb-2 text-foreground">Send Us a Message</h3>
            <p className="text-muted-foreground mb-8">Fill out the form below and we will get back to you within 24 hours.</p>
            
            {success ? (
              <div className="bg-green-50 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 border border-green-100">
                <div className="bg-green-100 p-4 rounded-full text-green-600">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-green-800">Message Sent!</h4>
                <p className="text-green-700">Thank you for reaching out to Maintructioncompany. We have received your inquiry and will contact you shortly.</p>
                <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4">Send Another Message</Button>
              </div>
            ) : (
              <form action={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100">
                    {error}
                  </div>
                )}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-foreground">Full Name</label>
                    <Input id="name" name="name" placeholder="John Doe" required className="h-12 bg-gray-50/50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-foreground">Phone Number</label>
                    <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" className="h-12 bg-gray-50/50" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-foreground">Email Address</label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="h-12 bg-gray-50/50" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-semibold text-foreground">Service Required</label>
                    <select id="service" name="service" defaultValue="" className="w-full h-12 px-3 rounded-md border border-input bg-gray-50/50 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      <option value="" disabled>Select a service</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrical">Electrical</option>
                      <option value="carpentry">Carpentry</option>
                      <option value="ac">AC Service</option>
                      <option value="painting">Painting</option>
                      <option value="civil">Civil Work</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">Your Message</label>
                  <Textarea 
                    id="message" 
                    name="message"
                    required
                    placeholder="Tell us about your project or the issue you're facing..." 
                    className="min-h-[150px] bg-gray-50/50 resize-none" 
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto h-14 px-10 text-lg font-bold bg-primary hover:bg-primary/90 gap-2">
                  {isSubmitting ? "Sending..." : (
                    <>
                      <Send size={18} />
                      Send Request
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
