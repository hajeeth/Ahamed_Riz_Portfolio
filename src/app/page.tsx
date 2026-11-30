"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import HeroSection from "@/components/sections/hero";
import WhatIDoSection from "@/components/sections/what-i-do";
import SkillsSection from "@/components/sections/skills";
import ProjectsSection from "@/components/sections/projects";
import ExperienceSection from "@/components/sections/experience";
import EventsSection from "@/components/sections/events";
import CertificatesSection from "@/components/sections/certificates";
import ContactSection from "@/components/sections/contact";

export default function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-slate-100 dark:bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <WhatIDoSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EventsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}
