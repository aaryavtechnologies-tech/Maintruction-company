import { AboutUs } from "@/components/sections/AboutUs";
import { TrustIndicators } from "@/components/sections/TrustIndicators";

export const metadata = {
  title: "About Us | Maintruction Company",
  description: "Learn more about Maintruction Company and our commitment to professional home maintenance.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-12">
      <AboutUs />
      <TrustIndicators />
    </div>
  );
}
