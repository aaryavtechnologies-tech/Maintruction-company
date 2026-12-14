"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Phone, Hammer } from "lucide-react";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Maintructioncompany Logo"
            width={48}
            height={48}
            className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-primary"
            onError={(e) => {
              // Fallback if logo is missing
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden bg-primary text-white p-2 rounded-lg">
            <Hammer size={24} />
          </div>
          <span
            className={`font-heading font-bold text-xl md:text-2xl ${
              isScrolled ? "text-primary" : "text-white lg:text-primary"
            }`}
          >
            Maintructioncompany
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-medium transition-colors hover:text-accent ${
                isScrolled ? "text-foreground" : "text-white/90 lg:text-foreground"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a 
            href="tel:+917976033847"
            className={buttonVariants({ variant: isScrolled ? "outline" : "secondary", className: "gap-2 font-semibold" })}
          >
            <Phone size={16} />
            Call Now
          </a>
          <Link
            href="/contact"
            className={buttonVariants({ className: "font-semibold bg-accent hover:bg-accent/90 text-white" })}
          >
            Get Free Quote
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className={isScrolled ? "text-foreground" : "text-white md:text-foreground"}
                />
              }
            >
              <Menu size={24} />
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="text-left font-heading text-primary">Menu</SheetTitle>
              <div className="flex flex-col gap-6 mt-8">
                <nav className="flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-lg font-medium text-foreground hover:text-accent transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-4 mt-4">
                  <a 
                    href="tel:+917976033847"
                    className={buttonVariants({ variant: "outline", className: "w-full gap-2 justify-center" })}
                  >
                    <Phone size={16} />
                    Call Now
                  </a>
                  <Link
                    href="/contact"
                    className={buttonVariants({ className: "w-full bg-accent hover:bg-accent/90 text-white justify-center" })}
                  >
                    Get Free Quote
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
