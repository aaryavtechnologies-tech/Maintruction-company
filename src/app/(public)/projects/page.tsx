import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata = {
  title: "Projects | Maintruction Company",
  description: "View our portfolio of recently completed home maintenance and improvement projects.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-24 pb-12">
      <FeaturedProjects />
      <CTABanner />
    </div>
  );
}
