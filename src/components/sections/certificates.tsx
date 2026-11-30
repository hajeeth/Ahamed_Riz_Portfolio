"use client";

import React from "react";
import { certificatesData } from "@/data/certificates";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { motion } from "motion/react";
import { Award, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export default function CertificatesSection() {
  return (
    <SectionWrapper id="certificates" className="max-w-7xl mx-auto py-20 px-4">
      <SectionHeader
        id="certificates"
        title="Certifications & Honors"
        desc="Verified Technical & Professional Accreditations"
        className="mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificatesData.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group p-8 rounded-3xl border border-border/70 bg-card hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Ambient corner light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none group-hover:bg-primary/10 transition-colors" />

            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-mono font-bold text-lg border border-primary/20">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-mono text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <Award className="w-4 h-4 text-primary" />
                      <span>{cert.issuer}</span>
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {cert.description}
              </p>
            </div>

            <div className="border-t border-border/50 pt-5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-500 font-medium">
                <CheckCircle className="w-4 h-4" />
                <span>Verified Credential</span>
              </span>

              <Link href={cert.file} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  View Certificate
                  <ExternalLink className="ml-2 w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
