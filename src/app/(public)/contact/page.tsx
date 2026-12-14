import { ContactSection } from "@/components/sections/ContactSection";

export const metadata = {
  title: "Contact Us | Maintruction Company",
  description: "Get in touch with Maintruction Company for your home maintenance needs.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-12">
      <ContactSection />
    </div>
  );
}
