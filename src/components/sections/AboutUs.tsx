"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const features = [
  "Certified & Licensed Technicians",
  "100% Satisfaction Guarantee",
  "Transparent & Affordable Pricing",
  "Use of Premium Quality Materials"
];

export function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left: Images */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[400px] lg:h-[600px] rounded-3xl overflow-hidden w-full lg:w-11/12 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
                alt="Maintenance Professional"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            
            {/* Overlay Image */}
            <div className="absolute -bottom-10 -right-4 lg:-right-10 w-2/3 h-64 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-8 border-white hidden md:block">
              <Image
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
                alt="Team working"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute top-10 -left-6 lg:-left-10 bg-accent text-white p-6 rounded-2xl shadow-xl hidden sm:block">
              <div className="font-heading font-bold text-4xl mb-1">15+</div>
              <div className="text-sm font-medium opacity-90">Years of<br />Experience</div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              About Our Company
            </div>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Your Trusted Partner in <span className="text-primary">Home Maintenance</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              At Maintruction Company, we believe that your home deserves the best care. With over 15 years of experience in the industry, we have established ourselves as the go-to experts for all your home maintenance, repair, and improvement needs. Our dedicated team is committed to delivering excellence in every project, big or small.
            </p>
            
            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-accent shrink-0" size={24} />
                  <span className="text-foreground font-medium text-lg">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center border-t border-gray-100 pt-8">
              <Link
                href="/about"
                className={buttonVariants({ size: "lg", className: "h-14 px-8 text-lg font-semibold w-full sm:w-auto bg-primary hover:bg-primary/90" })}
              >
                More About Us
              </Link>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="bg-primary/10 p-3 rounded-full text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Call For Support</p>
                  <a href="tel:+917976033847" className="text-xl font-bold text-foreground hover:text-accent transition-colors">
                    +91 7976033847
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
