"use client";

import React, { useState } from "react";
import { servicesData, ServiceItem } from "@/data/services";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function WhatIDoSection() {
  const [activeService, setActiveService] = useState<ServiceItem>(servicesData[0]);

  return (
    <SectionWrapper id="services" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="services"
        title="What I Do"
        desc="Expertise, Services & Creative Problem Solving"
        className="mb-14"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Interactive Service Selectors */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            const isSelected = activeService.id === service.id;
            return (
              <button
                key={service.id}
                onClick={() => setActiveService(service)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${
                  isSelected
                    ? "bg-primary/10 border-primary shadow-lg shadow-primary/5"
                    : "bg-card/50 border-border/60 hover:border-primary/40 hover:bg-card/80"
                }`}
              >
                {/* Active vertical accent indicator */}
                {isSelected && (
                  <motion.div
                    layoutId="activeServiceIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"
                  />
                )}

                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      {service.tagline}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                    isSelected ? "text-primary translate-x-1" : "text-muted-foreground opacity-50"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Detailed Service Feature Showcase */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="p-8 sm:p-10 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-xl relative overflow-hidden shadow-xl"
            >
              {/* Ambient gradient blob */}
              <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                  <activeService.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                  Featured Specialization
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4">
                {activeService.title}
              </h3>

              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8">
                {activeService.description}
              </p>

              <div className="border-t border-border/60 pt-6 mb-8">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Core Capabilities & Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.deliverables.map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link href="#contact">
                  <Button className="rounded-xl px-6">
                    Request This Service
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link href="#projects">
                  <Button variant="outline" className="rounded-xl px-6">
                    View Related Projects
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
