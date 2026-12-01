"use client";
import React from "react";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";

const linkClass =
  "group inline-flex items-center gap-3 text-foreground transition-colors hover:text-primary";
const arrowClass =
  "size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-6xl mx-auto px-4 pb-24">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={<>Let&apos;s work together</>}
        desc="Have a project in mind? Tell me what you are building."
      />
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <a
              href={`mailto:${config.email}`}
              className="mt-1 inline-block break-all font-display text-xl font-bold tracking-tight text-foreground underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary md:text-2xl"
            >
              {config.email}
            </a>
          </div>
          <ul className="flex flex-col gap-3">
            <li>
              <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <SiLinkedin aria-hidden className="size-5" />
                LinkedIn
                <ArrowUpRight aria-hidden className={arrowClass} />
              </a>
            </li>
            <li>
              <a href={config.social.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <SiGithub aria-hidden className="size-5" />
                GitHub
                <ArrowUpRight aria-hidden className={arrowClass} />
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
