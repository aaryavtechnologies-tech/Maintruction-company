"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Clock, ShieldCheck, Zap, ThumbsUp, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const floatingCards = [
  { icon: Clock, title: "24/7 Support", delay: 0.2 },
  { icon: ShieldCheck, title: "Expert Technicians", delay: 0.4 },
  { icon: Zap, title: "Fast Response", delay: 0.6 },
  { icon: ThumbsUp, title: "Trusted Service", delay: 0.8 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#F8FAFC]">
      {/* Background Gradient & Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#0F4C81 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Premium Home Services in Ahmedabad
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6">
              Professional <span className="text-primary">Home Maintenance</span> & Improvement Services
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Reliable, affordable, and expert home services. From plumbing to full renovations, our certified professionals ensure your home is in perfect condition.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className={buttonVariants({ size: "lg", className: "text-lg h-14 px-8 gap-2 bg-primary hover:bg-primary/90 group" })}
              >
                Get Free Quote
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:+917976033847"
                className={buttonVariants({ size: "lg", variant: "outline", className: "text-lg h-14 px-8 gap-2 bg-white hover:bg-gray-50 border-gray-200" })}
              >
                Call Now: +91 7976033847
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Customer" fill sizes="40px" className="object-cover" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-accent">
                  {Array(5).fill(0).map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <span>Trusted by 500+ homeowners</span>
              </div>
            </div>
          </motion.div>

          {/* Right Content / Illustration */}
          <div className="relative h-[500px] lg:h-[600px] w-full hidden md:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-10"
            >
              {/* Main Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop"
                  alt="Professional Maintenance Worker"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>

            {/* Floating Cards */}
            {floatingCards.map((card, index) => {
              const Icon = card.icon;
              const positions = [
                "top-10 -left-12",
                "top-1/3 -right-10",
                "bottom-1/4 -left-8",
                "-bottom-6 right-10"
              ];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: card.delay, duration: 0.5 }}
                  className={`absolute z-20 ${positions[index]} bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce`}
                  style={{ animationDuration: `${3 + index}s` }}
                >
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <Icon size={24} />
                  </div>
                  <span className="font-semibold text-sm whitespace-nowrap">{card.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
