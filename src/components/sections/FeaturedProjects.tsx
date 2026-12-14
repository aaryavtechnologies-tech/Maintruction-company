"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { buttonVariants } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  image_url: string;
}

const staticProjects = [
  {
    id: '1',
    title: "Modern Kitchen Renovation",
    category: "Home Renovation",
    location: "Bodakdev, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: '2',
    title: "Complete Plumbing Overhaul",
    category: "Plumbing",
    location: "Vastrapur, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '3',
    title: "Smart Home Electrical Wiring",
    category: "Electrical",
    location: "Satellite, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: '4',
    title: "Luxury Bathroom Remodel",
    category: "Civil Work",
    location: "Bopal, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: '5',
    title: "Exterior Painting & Weatherproofing",
    category: "Painting",
    location: "Navrangpura, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2051&auto=format&fit=crop"
  }
];

export function FeaturedProjects() {
  const [projects, setProjects] = useState<ProjectItem[]>(staticProjects);

  useEffect(() => {
    async function fetchProjects() {
      const supabase = createClient();
      const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) {
        setProjects(data);
      }
    }
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-20">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              Our Portfolio
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Take a look at some of our recent work. We take pride in delivering excellence in every project we undertake.
            </p>
          </div>
          <Link
            href="/projects"
            className={buttonVariants({ variant: "outline", className: "hidden md:flex gap-2" })}
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Carousel */}
        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6 lg:-ml-8">
              {projects.map((project, index) => (
                <CarouselItem key={project.id} className="pl-4 md:pl-6 lg:pl-8 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative rounded-3xl overflow-hidden cursor-pointer"
                  >
                    <div className="relative h-[400px] lg:h-[500px] w-full">
                      <Image
                        src={project.image_url || "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop"}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-6 left-6 bg-accent text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                        {project.category}
                      </div>

                      {/* Content Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="font-heading text-2xl font-bold text-white mb-2">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-2 text-white/70 mb-4">
                          <MapPin size={16} className="text-accent" />
                          <span className="text-sm font-medium">{project.location}</span>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Link
                            href="/projects"
                            className={buttonVariants({ variant: "ghost", className: "text-white hover:text-white hover:bg-white/20 gap-2 px-0" })}
                          >
                            View Details
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-12 md:hidden">
              <Link
                href="/projects"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                View All Projects
              </Link>
            </div>
            <div className="hidden md:block">
              <CarouselPrevious className="left-[-20px] lg:left-[-30px] border-gray-200 hover:bg-primary hover:text-white transition-colors" />
              <CarouselNext className="right-[-20px] lg:right-[-30px] border-gray-200 hover:bg-primary hover:text-white transition-colors" />
            </div>
          </Carousel>
        </div>

      </div>
    </section>
  );
}
