"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Wrench, 
  Droplet, 
  Zap, 
  Paintbrush, 
  Wind, 
  Hammer,
  ArrowRight,
  type LucideIcon
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";

interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  image_url: string;
}

const iconMap: Record<string, LucideIcon> = {
  Wrench,
  Droplet,
  Zap,
  Paintbrush,
  Wind,
  Hammer
};

const staticServices = [
  {
    id: '1',
    icon: "Wrench",
    title: "General Maintenance",
    description: "Comprehensive home repair and maintenance services for a hassle-free living experience.",
    image_url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '2',
    icon: "Zap",
    title: "Electrical Work",
    description: "Expert electrical installations, repairs, and safety checks by certified professionals.",
    image_url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: '3',
    icon: "Droplet",
    title: "Plumbing Services",
    description: "Fast and reliable solutions for leaks, pipe installations, and bathroom renovations.",
    image_url: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '4',
    icon: "Wind",
    title: "AC Service",
    description: "Complete maintenance, repair, and installation of air conditioning systems.",
    image_url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '5',
    icon: "Paintbrush",
    title: "Painting",
    description: "Premium interior and exterior painting services with high-quality finishes.",
    image_url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '6',
    icon: "Hammer",
    title: "Carpentry",
    description: "Custom furniture design, structural repairs, and expert wood craftsmanship.",
    image_url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop"
  }
];

export function Services() {
  const [services, setServices] = useState<ServiceItem[]>(staticServices);

  useEffect(() => {
    async function fetchServices() {
      const supabase = createClient();
      const { data } = await supabase.from('services').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) {
        setServices(data);
      }
    }
    fetchServices();
  }, []);

  return (
    <section id="services" className="py-20 lg:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 lg:mb-24">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              What We Offer
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Professional <span className="text-primary">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              From minor repairs to major renovations, our skilled team is equipped to handle all your home maintenance needs with precision and care.
            </p>
          </div>
          <Link
            href="/services"
            className={buttonVariants({ variant: "outline", className: "hidden md:flex gap-2 bg-white hover:bg-muted" })}
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Wrench;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_8px_30px_rgba(15,76,129,0.12)] transition-all duration-300"
              >
                {/* Image Section */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={service.image_url || "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=2070&auto=format&fit=crop"}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-6 right-6 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300">
                    <IconComponent className="text-accent" size={28} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all"
                  >
                    Get a Quote
                    <ArrowRight size={18} className="text-accent" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Button */}
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/services"
            className={buttonVariants({ variant: "outline", className: "w-full bg-white" })}
          >
            View All Services
          </Link>
        </div>

      </div>
    </section>
  );
}
