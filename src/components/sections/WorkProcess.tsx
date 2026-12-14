"use client";

import { motion } from "framer-motion";
import { PhoneCall, Search, Wrench, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Contact Us",
    description: "Call us or fill out our online form to schedule an appointment.",
    number: "01"
  },
  {
    icon: Search,
    title: "Free Inspection & Quote",
    description: "Our experts will visit your property, assess the issue, and provide a transparent quote.",
    number: "02"
  },
  {
    icon: Wrench,
    title: "Professional Service",
    description: "Our certified technicians perform the required service efficiently and cleanly.",
    number: "03"
  },
  {
    icon: CheckCircle2,
    title: "Final Quality Check",
    description: "We ensure everything meets our high standards before we consider the job done.",
    number: "04"
  }
];

export function WorkProcess() {
  return (
    <section className="py-20 lg:py-32 bg-[#0A2D4D] text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-accent font-semibold text-sm mb-6">
            How It Works
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Our Simple <span className="text-accent">Work Process</span>
          </h2>
          <p className="text-lg text-white/70">
            We&apos;ve streamlined our process to ensure a hassle-free experience from your first call to the final inspection.
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden lg:block">
            <motion.div 
              className="h-full bg-accent"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step Number Badge */}
                  <div className="absolute -top-6 -right-2 lg:right-4 text-6xl font-black text-white/5 font-heading select-none group-hover:text-white/10 transition-colors">
                    {step.number}
                  </div>
                  
                  {/* Icon Circle */}
                  <div className="w-24 h-24 rounded-full bg-[#0F4C81] border-4 border-[#0A2D4D] flex items-center justify-center text-white mb-8 relative z-10 shadow-xl group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <Icon size={40} />
                  </div>
                  
                  <h3 className="font-heading text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-white/70 leading-relaxed max-w-sm">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
