import React from "react";
import { getSubstackPosts } from "@/lib/substack";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { StackMatrixSection } from "@/components/sections/StackMatrixSection";
import { WritingPublicSection } from "@/components/sections/WritingPublicSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const { posts, isLive } = await getSubstackPosts(3);

  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <StackMatrixSection />
      <WritingPublicSection posts={posts} isLiveFeed={isLive} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
