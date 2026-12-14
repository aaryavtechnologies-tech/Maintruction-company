"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function CTABanner() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81] to-[#1a65a3] z-0" />
      
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-3xl z-0" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left max-w-2xl"
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Need Expert Home Maintenance Services?
            </h2>
            <p className="text-xl text-white/80 font-medium">
              Get in touch with our certified professionals today. We offer competitive pricing, premium quality, and a 100% satisfaction guarantee.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto"
          >
            <Link
              href="/contact"
              className={buttonVariants({ size: "lg", className: "h-16 px-10 text-lg font-bold bg-accent hover:bg-accent/90 text-white shadow-xl shadow-accent/20 group" })}
            >
              Get Free Quote
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+917976033847"
              className={buttonVariants({ size: "lg", variant: "outline", className: "h-16 px-10 text-lg font-bold bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-colors" })}
            >
              <Phone size={20} className="mr-2" />
              Call Now
            </a>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
