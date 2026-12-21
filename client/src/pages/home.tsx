import { Hero, Pillars } from "@/components/home/hero";
import { CoursesSection } from "@/components/home/courses-section";
import { CommunitySection, GivingBand } from "@/components/home/community-section";
import { COURSES } from "@/data/courses";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <Pillars />
      <CoursesSection courses={COURSES} />
      <CommunitySection />
      <GivingBand />
    </div>
  );
}
