"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    id: 1,
    name: "Rajesh Patel",
    role: "Homeowner",
    image: "https://i.pravatar.cc/150?img=11",
    content: "Maintruction Company completely transformed our old bathroom. Their team was highly professional, punctual, and left everything spotless. The quality of work is outstanding!",
    rating: 5
  },
  {
    id: 2,
    name: "Sneha Desai",
    role: "Property Manager",
    image: "https://i.pravatar.cc/150?img=5",
    content: "I manage several properties in Ahmedabad, and Maintruction is my go-to for all maintenance needs. Whether it's plumbing or electrical emergencies, they are always reliable.",
    rating: 5
  },
  {
    id: 3,
    name: "Amit Shah",
    role: "Business Owner",
    image: "https://i.pravatar.cc/150?img=3",
    content: "We hired them for a complete office renovation. They finished the project ahead of schedule and within budget. The craftsmanship and attention to detail were impressive.",
    rating: 4
  },
  {
    id: 4,
    name: "Pooja Mehta",
    role: "Homeowner",
    image: "https://i.pravatar.cc/150?img=9",
    content: "Excellent AC servicing and electrical work! The technicians were polite and explained the issues clearly. Pricing was very transparent. Highly recommend their services.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
            Client Testimonials
          </div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our <span className="text-primary">Customers Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don&apos;t just take our word for it. Read what our satisfied clients have to say about our premium services.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto px-4 md:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={testimonial.id} className="pl-4 md:pl-6 md:basis-1/2">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white p-8 lg:p-10 rounded-3xl shadow-lg border border-gray-100 h-full flex flex-col relative"
                  >
                    <Quote className="absolute top-8 right-8 text-primary/10" size={60} />
                    
                    <div className="flex text-accent mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} fill={i < testimonial.rating ? "currentColor" : "none"} className={i >= testimonial.rating ? "text-gray-300" : ""} />
                      ))}
                    </div>
                    
                    <p className="text-lg text-muted-foreground leading-relaxed flex-1 mb-8 relative z-10 font-medium">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                    
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-foreground text-lg">{testimonial.name}</h4>
                        <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="left-[-20px] lg:left-[-50px] border-gray-200 hover:bg-primary hover:text-white transition-colors w-12 h-12" />
              <CarouselNext className="right-[-20px] lg:right-[-50px] border-gray-200 hover:bg-primary hover:text-white transition-colors w-12 h-12" />
            </div>
          </Carousel>
        </div>

      </div>
    </section>
  );
}
