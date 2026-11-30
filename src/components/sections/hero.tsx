"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import dynamic from "next/dynamic";
import { Button } from "../ui/button";
import { File, Sparkles } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";

// Dynamic import with SSR false for Three.js 3D Avatar
const CharacterScene = dynamic(() => import("../character/character-scene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen pt-20 md:pt-0")}>
      <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left Column: Info, Headline, CTAs */}
        <div
          className={cn(
            "z-[2] flex flex-col justify-center items-center md:items-start text-center md:text-left py-12 md:py-0"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col max-w-xl">
              <div>
                <BlurIn delay={0.4}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Full-Stack Developer & UI/UX Designer</span>
                  </div>
                </BlurIn>

                <BlurIn delay={0.6}>
                  <p
                    className={cn(
                      "font-medium text-lg text-slate-500 dark:text-zinc-400 cursor-default"
                    )}
                  >
                    Hello, I am
                  </p>
                </BlurIn>

                <BlurIn delay={0.8}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "leading-none text-transparent text-slate-800 text-center md:text-left my-2",
                          "font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl",
                          "cursor-default text-edge-outline font-display"
                        )}
                      >
                        Hajeeth
                        <br />
                        <span className="text-primary">Ahamed</span>
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black font-mono text-xs"
                    >
                      Also known as Ahamed Riz (Riz-Man) 🚀
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>

                <BlurIn delay={1.0}>
                  <p
                    className={cn(
                      "mt-2 font-mono text-sm sm:text-base text-slate-500 dark:text-zinc-400 cursor-default"
                    )}
                  >
                    Crafting immersive 3D web experiences, robust full-stack applications & clean UI/UX designs.
                  </p>
                </BlurIn>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 w-full sm:w-fit justify-center md:justify-start">
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <BoxReveal delay={1.2} width="100%">
                    <Button className="flex items-center gap-2 w-full px-6 py-5 rounded-xl font-medium shadow-lg shadow-primary/20">
                      <File size={20} />
                      <span>Download Resume</span>
                    </Button>
                  </BoxReveal>
                </Link>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href="#contact" className="w-full sm:w-auto">
                        <Button
                          variant="outline"
                          className="w-full px-6 py-5 rounded-xl"
                        >
                          Hire Me
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Let's collaborate on something awesome! 🤝</p>
                    </TooltipContent>
                  </Tooltip>

                  <div className="flex items-center gap-2">
                    <Link
                      href={config.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl">
                        <SiLinkedin size={18} />
                      </Button>
                    </Link>
                    <Link
                      href={config.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                    >
                      <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl">
                        <SiGithub size={18} />
                      </Button>
                    </Link>
                    <Link
                      href={config.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Twitter"
                    >
                      <Button variant="outline" size="icon" className="w-10 h-10 rounded-xl">
                        <SiX size={18} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: 3D Interactive Character Avatar */}
        <div className="col-span-1 flex items-center justify-center relative z-[2]">
          <CharacterScene />
        </div>
      </div>

      <div className="absolute bottom-6 left-[50%] -translate-x-1/2 z-10">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
