import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export const metadata = {
  title: "Our Services | Maintruction Company",
  description: "Explore the wide range of home maintenance and improvement services offered by Maintruction Company.",
};

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-12">
      <Services />
      <WhyChooseUs />
    </div>
  );
}
