"use client";

import React from "react";
import Image from "next/image";
import { eventsData } from "@/data/events";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion } from "motion/react";
import { MapPin, Calendar, Award } from "lucide-react";
import { Badge } from "../ui/badge";

export default function EventsSection() {
  return (
    <SectionWrapper id="events" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="events"
        title="Events & Hackathons"
        desc="Startup Showcases, Leadership Summits & Academic Initiatives"
        className="mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventsData.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group rounded-2xl border border-border/70 bg-card overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative w-full h-52 overflow-hidden bg-muted">
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

              <div className="absolute top-3 left-3">
                <Badge variant="secondary" className="backdrop-blur-md bg-background/80 text-foreground font-mono text-xs">
                  {event.badge}
                </Badge>
              </div>

              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-mono text-white/90 drop-shadow">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{event.location}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-primary font-semibold tracking-wider uppercase block mb-1">
                  {event.tagline}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
