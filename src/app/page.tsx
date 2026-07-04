import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import MissionVision from "@/components/sections/MissionVision";
import FeaturedCampaigns from "@/components/sections/FeaturedCampaigns";
import VolunteerCTA from "@/components/sections/VolunteerCTA";
import Testimonials from "@/components/sections/Testimonials";
import DonationCTA from "@/components/sections/DonationCTA";
import BlogPreview from "@/components/sections/BlogPreview";
import Partners from "@/components/sections/Partners";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <MissionVision />
      <FeaturedCampaigns />
      <VolunteerCTA />
      <Testimonials />
      <DonationCTA />
      <BlogPreview />
      <Partners />
    </>
  );
}
