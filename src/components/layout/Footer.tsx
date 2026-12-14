import Link from "next/link";
import Image from "next/image";
import { Hammer, MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-[#0A2D4D] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Maintructioncompany Logo"
                width={48}
                height={48}
                className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-accent"
              />
              <div className="hidden bg-accent text-white p-2 rounded-lg">
                <Hammer size={24} />
              </div>
              <span className="font-heading font-bold text-2xl">
                Maintructioncompany
              </span>
            </Link>
            <p className="text-white/70 leading-relaxed">
              We provide comprehensive home improvement and maintenance services including plumbing, electrical, carpentry, AC servicing, painting, and civil work.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 hover:text-white">
                <FaFacebook size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 hover:text-white">
                <FaTwitter size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 hover:text-white">
                <FaInstagram size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/10 hover:text-white">
                <FaLinkedin size={20} />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Featured Projects", href: "/projects" },
                { label: "Testimonials", href: "/#testimonials" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/70 hover:text-accent transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg">Our Services</h3>
            <ul className="space-y-3">
              {["Plumbing Services", "Electrical Work", "Carpentry", "AC Maintenance", "Painting", "Home Renovation"].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-white/70 hover:text-accent transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="font-heading font-semibold text-lg">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-accent shrink-0 mt-1" size={20} />
                <span className="text-white/70 leading-relaxed">
                  65 Titanium City Centre Mall,<br />
                  Ahmedabad, Gujarat, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <a href="tel:+917976033847" className="text-white/70 hover:text-accent transition-colors">
                  +91 7976033847
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <a href="mailto:info@maintruction.com" className="text-white/70 hover:text-accent transition-colors">
                  info@maintruction.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm">
          <p>© {new Date().getFullYear()} Maintructioncompany. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/admin/login" className="hover:text-white transition-colors">Admin Login</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
