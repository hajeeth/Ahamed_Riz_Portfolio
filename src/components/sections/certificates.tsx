"use client";

import React from "react";
import { certificatesData } from "@/data/certificates";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function CertificatesSection() {
  return (
    <SectionWrapper id="certificates" className="max-w-5xl mx-auto py-20 px-4">
      <SectionHeader
        id="certificates"
        title="Certifications & Honors"
        desc="Courses and credentials"
        className="mb-14"
      />

      <ul className="border-t border-border">
        {certificatesData.map((cert, index) => (
          <motion.li
            key={cert.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-40px" }}
            className="border-b border-border"
          >
            <Link
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-3 rounded-sm py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-10"
            >
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">
                {cert.description}
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                View
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </SectionWrapper>
  );
}
