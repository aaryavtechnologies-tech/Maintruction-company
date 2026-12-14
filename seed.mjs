import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
dotenv.config()

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

const projects = [
  {
    title: "Modern Kitchen Renovation",
    category: "Home Renovation",
    location: "Bodakdev, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop"
  },
  {
    title: "Complete Plumbing Overhaul",
    category: "Plumbing",
    location: "Vastrapur, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1505798577917-a65157d3320a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Smart Home Electrical Wiring",
    category: "Electrical",
    location: "Satellite, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Luxury Bathroom Remodel",
    category: "Civil Work",
    location: "Bopal, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2069&auto=format&fit=crop"
  },
  {
    title: "Exterior Painting & Weatherproofing",
    category: "Painting",
    location: "Navrangpura, Ahmedabad",
    image_url: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2051&auto=format&fit=crop"
  }
];

const services = [
  {
    icon: "Wrench",
    title: "General Maintenance",
    description: "Comprehensive home repair and maintenance services for a hassle-free living experience.",
    image_url: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: "Zap",
    title: "Electrical Work",
    description: "Expert electrical installations, repairs, and safety checks by certified professionals.",
    image_url: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop"
  },
  {
    icon: "Droplet",
    title: "Plumbing Services",
    description: "Fast and reliable solutions for leaks, pipe installations, and bathroom renovations.",
    image_url: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: "Wind",
    title: "AC Service",
    description: "Complete maintenance, repair, and installation of air conditioning systems.",
    image_url: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: "Paintbrush",
    title: "Painting",
    description: "Premium interior and exterior painting services with high-quality finishes.",
    image_url: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: "Hammer",
    title: "Carpentry",
    description: "Custom furniture design, structural repairs, and expert wood craftsmanship.",
    image_url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop"
  }
];

async function seed() {
  const { error: authError } = await supabase.auth.signInWithPassword({
    email: 'testadmin@gmail.com',
    password: 'admin123'
  });

  if (authError) {
    console.error("Auth error:", authError.message);
    return;
  }

  console.log("Logged in successfully. Inserting data...");

  const { error: pError } = await supabase.from('projects').insert(projects);
  if (pError) console.error("Error seeding projects:", pError.message);
  else console.log("Seeded projects successfully!");

  const { error: sError } = await supabase.from('services').insert(services);
  if (sError) console.error("Error seeding services:", sError.message);
  else console.log("Seeded services successfully!");
}

seed();
