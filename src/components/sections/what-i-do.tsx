"use client";

import React, { useState } from "react";
import { servicesData } from "@/data/services";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function WhatIDoSection() {
  const [openId, setOpenId] = useState<number>(servicesData[0].id);

  return (
    <SectionWrapper id="services" className="max-w-5xl mx-auto py-20 px-4">
      <SectionHeader
        id="services"
        title="What I Do"
        desc="Expertise, services and creative problem solving"
        className="mb-14"
      />

      <ul className="border-t border-border">
        {servicesData.map((service) => {
          const open = openId === service.id;
          return (
            <li key={service.id} className="border-b border-border">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`service-${service.id}`}
                onClick={() => setOpenId(open ? -1 : service.id)}
                className="group flex w-full items-center justify-between gap-6 rounded-sm py-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <span className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-8">
                  <h3
                    className={cn(
                      "font-display text-2xl font-bold tracking-tight transition-colors duration-300 md:text-4xl",
                      open ? "text-primary" : "text-foreground group-hover:text-primary"
                    )}
                  >
                    {service.title}
                  </h3>
                  <span className="text-sm font-normal text-muted-foreground md:text-base">
                    {service.tagline}
                  </span>
                </span>
                <Plus
                  aria-hidden
                  className={cn(
                    "size-6 shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-hover:text-primary",
                    open && "rotate-45 text-primary"
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={`service-${service.id}`}
                    key="panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-10 md:grid-cols-[1.3fr_1fr] md:gap-14">
                      <p className="max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
                        {service.description}
                      </p>
                      <ul className="flex flex-col gap-2.5 text-sm font-medium text-foreground md:text-base">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="border-b border-border/60 pb-2.5 last:border-b-0"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link href="#contact">
          <Button className="rounded-xl px-6">
            Start a project
            <ArrowUpRight className="ml-2 size-4" />
          </Button>
        </Link>
        <Link href="#projects">
          <Button variant="outline" className="rounded-xl px-6">
            See the work
          </Button>
        </Link>
      </div>
    </SectionWrapper>
  );
}
