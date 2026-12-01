"use client";

import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const ExperienceSection = () => {
  return (
    <SectionWrapper
      id="experience"
      className="mx-auto w-full max-w-5xl px-4 py-20"
    >
      <SectionHeader
        id="experience"
        title="Experience"
        desc="Where I've built, shipped and learned"
        className="mb-14"
      />

      <ol className="border-t border-border">
        {EXPERIENCE.map((exp, index) => (
          <ExperienceRow key={exp.id} experience={exp} index={index} />
        ))}
      </ol>
    </SectionWrapper>
  );
};

const ExperienceRow = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-50px" }}
      className="grid gap-4 border-b border-border py-10 md:grid-cols-[11rem_1fr] md:gap-12"
    >
      <div className="flex flex-col gap-1.5 text-sm tabular-nums text-muted-foreground">
        {experience.periods.map((p) => {
          const active = p.end === "Present";
          return (
            <span
              key={`${p.start}-${p.end}`}
              className={cn("flex items-center gap-2", active && "text-foreground")}
            >
              {active && (
                <span aria-hidden className="relative flex size-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-500/60 motion-safe:animate-ping" />
                  <span className="relative size-2 rounded-full bg-emerald-500" />
                </span>
              )}
              {p.start} – {p.end}
            </span>
          );
        })}
      </div>

      <div>
        <h3 className="font-display text-xl font-bold tracking-tight text-foreground md:text-2xl">
          {experience.title}
        </h3>
        <p className="mt-1 text-base text-muted-foreground">{experience.company}</p>

        <ul className="mt-5 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground marker:text-primary">
          {experience.description.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
          {experience.skills.map((skillName) => {
            const skill = SKILLS[skillName as SkillNames];
            return (
              <li key={skillName} className="inline-flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={skill.icon}
                  alt=""
                  className="size-4 object-contain"
                />
                {skill.label}
              </li>
            );
          })}
        </ul>
      </div>
    </motion.li>
  );
};

export default ExperienceSection;
