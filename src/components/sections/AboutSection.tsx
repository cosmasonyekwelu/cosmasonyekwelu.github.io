"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, SectionHeader } from "@/components/ui/RevealText";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-hairline py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            code="05 // ABOUT · THREE HONEST PHASES"
            title="Builder, trader, back to engineering."
            description={siteConfig.aboutIntro}
          />
        </Reveal>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Portrait Frame */}
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-lg border border-hairline bg-surface p-3">
              <div className="group relative aspect-[3/4] overflow-hidden rounded-md border border-hairline bg-canvas">
                <Image
                  src="/images/cosmas-portrait.png"
                  alt="Cosmas Onyekwelu — Full-Stack Developer, AI Automation Specialist, and OTC Crypto Trader based in Lagos, Nigeria"
                  width={1087}
                  height={1447}
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="h-full w-full object-cover object-top grayscale-[28%] contrast-[1.03] transition-all duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
                {/* Subtle corner framing ticks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-white/10"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px]">
                <span className="font-semibold text-ink">COSMAS ONYEKWELU</span>
                <span className="inline-flex items-center gap-1 text-ink-secondary">
                  <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                  Lagos, NG
                </span>
              </div>
              <p className="mt-1 px-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                BACKEND · AI AUTOMATION · OTC CRYPTO
              </p>
            </div>
          </Reveal>

          {/* Honest 3-Phase Career Ledger */}
          <div className="space-y-4 lg:col-span-8">
            {siteConfig.aboutPhases.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.06}
                className="rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-border-strong sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="font-semibold tracking-[0.14em] text-accent">
                    {item.phase}
                  </span>
                  <span className="rounded border border-hairline bg-elevated px-2.5 py-0.5 text-[10px] text-ink-secondary">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl font-bold text-ink sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {item.summary}
                </p>

                <div className="mt-4 border-t border-hairline pt-3 font-mono text-xs text-ink">
                  <span className="mr-2 text-accent">KEY EDGE //</span>
                  {item.takeaway}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
