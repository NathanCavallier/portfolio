"use client";

import Image from "next/image";
import Link from "next/link";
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
    <section className="hero-konoha relative min-h-screen flex flex-col justify-center overflow-hidden bg-grid">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-red-500/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="space-y-8">
            {/* Status badge */}
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-start gap-2 px-4 py-2 rounded-xl border border-accent/30 bg-accent/5 text-accent"
            >
              <FaMapMarkerAlt aria-hidden="true" className="mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold">{t("hero.badge")}</p>
                <p className="text-sm text-foreground">{t("hero.search_region")}</p>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div {...fadeUp(0.12)} className="space-y-2">
              <p className="text-muted font-mono text-sm tracking-widest uppercase">
                {t("hero.role")}
              </p>
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-none tracking-tight">
                <span className="block text-foreground">Nathan</span>
                <span className="block hero-name-gradient">Imogo</span>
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
                "TypeScript",
                "Node.js",
                "React",
                "C# / .NET",
                "SQL",
                "API REST",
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
                className="hero-action-primary px-6 py-3 text-bg font-display font-bold rounded-xl transition-colors text-sm"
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
                href={profile.cv}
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
            className="hero-profile-shell flex justify-center lg:justify-end"
          >
            <div className="hero-portrait-card">
              <Image
                src="/photo.jpg"
                alt="Minato Namikaze, personnage de Naruto, dans une pose de combat"
                fill
                sizes="(min-width: 1024px) 360px, 85vw"
                className="hero-portrait-image"
                priority
              />
              <div className="hero-portrait-wash" aria-hidden="true" />
              <div className="hero-portrait-label">
                <span className="hero-chakra-dot" aria-hidden="true" />
                <span>QUATRIÈME HOKAGE</span>
              </div>

              <div className="hero-portrait-panel">
                <div className="mb-4 space-y-1">
                  <p className="font-display font-bold text-foreground text-xl">
                    {profile.name}
                  </p>
                  <p className="text-muted text-sm font-mono">
                    {t("hero.role")}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: t("hero.stat_projects"), target: 4, suffix: "+" },
                    { label: t("hero.stat_years"), target: 4, suffix: "+" },
                    { label: t("hero.stat_stack"), target: 10, suffix: "+" },
                    { label: t("hero.stat_languages"), text: "FR/EN" },
                  ].map(({ label, target, suffix, text }) => (
                    <div
                      key={label}
                      className="hero-stat flex flex-col items-center p-2.5 rounded-xl"
                    >
                      <span className="font-display font-bold text-amber-500 dark:text-amber-300 text-lg">
                        {text ?? (
                          <AnimatedCounter target={target!} suffix={suffix} />
                        )}
                      </span>
                      <span className="text-muted text-[11px] font-mono">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-muted text-xs font-mono">
                  <FaMapMarkerAlt className="text-amber-500 dark:text-amber-300" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp(0.52)} className="mt-12">
          <Link
            href="/projets/docshare"
            className="inline-flex rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm font-display font-semibold text-accent transition-colors hover:border-accent/60 hover:bg-accent/10"
          >
            {t("hero.cta_padem")}
          </Link>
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
