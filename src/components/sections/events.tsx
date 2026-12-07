"use client";

import React from "react";
import Image from "next/image";
import { eventsData } from "@/data/events";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function EventsSection() {
  return (
    <SectionWrapper id="events" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="events"
        title="Events & Hackathons"
        desc="Startup showcases, leadership summits and academic initiatives"
        className="mb-14"
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
        {eventsData.map((event, index) => {
          const featured = index === 0;
          return (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className={cn("group flex flex-col", featured ? "lg:col-span-4" : "lg:col-span-2")}
            >
              <div
                className={cn(
                  "relative w-full overflow-hidden rounded-2xl bg-muted",
                  featured ? "aspect-[16/9]" : "aspect-[4/3]"
                )}
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes={featured ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm text-muted-foreground">
                  {event.badge} · {event.location}
                </p>
                <h3
                  className={cn(
                    "mt-1.5 font-display font-bold tracking-tight text-foreground transition-colors group-hover:text-primary",
                    featured ? "text-2xl md:text-3xl" : "text-xl"
                  )}
                >
                  {event.title}
                </h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
                  {event.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
