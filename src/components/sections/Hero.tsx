"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { profile } from "@/data/portfolio";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { FaCode, FaDownload, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-grid">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="space-y-8">
            {/* Status badge */}
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              {t("hero.badge")}
            </motion.div>

            {/* Heading */}
            <motion.div {...fadeUp(0.12)} className="space-y-2">
              <p className="text-muted font-mono text-sm tracking-widest uppercase">
                {t("hero.role")}
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none tracking-tight">
                <span className="block text-foreground">Nathan</span>
                <span className="block gradient-text">Imogo</span>
              </h1>
            </motion.div>

            <motion.p
              {...fadeUp(0.22)}
              className="text-lg text-muted leading-relaxed max-w-lg font-body"
            >
              {t("hero.tagline")}
            </motion.p>

            {/* Stack pills */}
            <motion.div {...fadeUp(0.32)} className="flex flex-wrap gap-2">
              {[
                "React.js",
                "Next.js",
                "Node.js",
                "TypeScript",
                "React Native",
                "AI",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono text-accent/80 border border-accent/20 rounded-full bg-accent/5"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div {...fadeUp(0.42)} className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projets"
                className="px-6 py-3 bg-accent text-bg font-display font-bold rounded-xl hover:bg-accent/90 transition-colors text-sm shadow-lg shadow-accent/20"
              >
                <FaCode className="inline mr-1" />
                {t("hero.cta_projects")}
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-border/50 text-foreground font-display font-medium rounded-xl hover:border-accent/50 hover:bg-accent/5 transition-all text-sm"
              >
                <FaEnvelope className="inline mr-1" />
                {t("hero.cta_contact")}
              </a>
              <a
                href="/Nathan_CV_Developpeur_informatique_fullstack_mewo.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-gold/40 text-gold font-display font-medium rounded-xl hover:bg-gold/10 transition-all text-sm"
              >
                <FaDownload className="inline mr-1" />
                {t("hero.cta_cv")}
              </a>
            </motion.div>
          </div>

          {/* Visual card */}
          <motion.div
            {...fadeUp(0.28)}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-90 lg:w-80 lg:h-106">
              <div className="absolute inset-0 glass rounded-3xl border border-accent/20 glow-accent" />

              <div className="relative h-full flex flex-col items-center justify-center gap-6 p-8">
                {/* Avatar */}
                <div>
                  {/** Cadre photo circulaire */}
                  <Image
                    src="/photo.jpg"
                    alt="Nathan Imogo"
                    width={200}
                    height={200}
                    className="rounded-full border-4 border-accent/30 glow-accent"
                    priority
                  />
                </div>

                <div className="text-center space-y-1">
                  <p className="font-display font-bold text-foreground text-lg">
                    {profile.name}
                  </p>
                  <p className="text-muted text-sm font-mono">
                    {t("hero.role")}
                  </p>
                </div>

                {/* Mini stats */}
                <div className="w-full grid grid-cols-2 gap-3">
                  {[
                    { label: t("hero.stat_projects"), target: 4, suffix: "+" },
                    { label: t("hero.stat_years"), target: 4, suffix: "+" },
                    { label: t("hero.stat_stack"), target: 10, suffix: "+" },
                    { label: t("hero.stat_languages"), text: "FR/EN" },
                  ].map(({ label, target, suffix, text }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center p-3 rounded-xl bg-border/5 border border-border/10"
                    >
                      <span className="font-display font-bold text-accent text-lg">
                        {text ?? (
                          <AnimatedCounter target={target!} suffix={suffix} />
                        )}
                      </span>
                      <span className="text-muted text-xs font-mono">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-muted text-xs font-mono">
                  <FaMapMarkerAlt className="text-accent" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Seeking banner */}
        <motion.div
          {...fadeUp(0.52)}
          className="mt-20 grid md:grid-cols-2 gap-4"
        >
          {[
            // Stage
            {
              label: t("hero.seeking_stage_label"),
              value: t("hero.seeking_stage"),
              accent: true,
            },
            // Alternance
            {
              label: t("hero.seeking_alt_label"),
              value: t("hero.seeking_alt"),
              accent: false,
            },
          ].map(({ label, value, accent }) => (
            <div
              key={label}
              className={`flex items-center gap-3 p-4 rounded-2xl border ${
                accent
                  ? "border-accent/30 bg-accent/5"
                  : "border-gold/30 bg-gold/5"
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  accent ? "bg-accent" : "bg-gold"
                }`}
              />
              <div>
                <p
                  className={`text-xs font-mono uppercase tracking-widest ${
                    accent ? "text-accent" : "text-gold"
                  }`}
                >
                  {label}
                </p>
                <p className="text-foreground text-sm font-display font-medium mt-0.5">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-mono text-muted">scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted to-transparent animate-pulse" />
      </div>
    </section>
  );
}
