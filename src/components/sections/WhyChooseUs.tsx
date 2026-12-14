"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Clock, CheckCircle2, Award, HeartHandshake, PhoneCall, PenTool, Lightbulb } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Certified Professionals", description: "Our team consists of fully licensed and insured technicians." },
  { icon: HeartHandshake, title: "Satisfaction Guaranteed", description: "We stand behind our work with a 100% satisfaction guarantee." },
  { icon: Clock, title: "Same-Day Service", description: "Quick response times and same-day service for emergencies." },
  { icon: Award, title: "Premium Quality", description: "We use only the highest quality materials and equipment." },
  { icon: CheckCircle2, title: "Affordable Pricing", description: "Transparent, upfront pricing with no hidden costs." },
  { icon: PenTool, title: "Modern Equipment", description: "Using the latest tools and technology for better results." },
  { icon: PhoneCall, title: "Emergency Support", description: "24/7 availability for your urgent maintenance needs." },
  { icon: Lightbulb, title: "Trusted Team", description: "Background-checked and highly experienced professionals." }
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Why Choose Us
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            The Maintruction <span className="text-primary">Difference</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don&apos;t just fix problems; we provide peace of mind. Here&apos;s why thousands of homeowners trust us.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F8FAFC] p-8 rounded-2xl border border-gray-100 hover:border-accent/50 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="bg-white w-16 h-16 rounded-xl shadow-sm flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <Icon size={32} />
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
