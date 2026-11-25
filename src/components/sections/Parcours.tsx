"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { education, experiences } from "@/data/portfolio";
import FadeUp from "@/components/ui/FadeUp";

const typeColors: Record<string, string> = {
  projet: "bg-accent text-bg",
  pro: "bg-purple-400 text-bg",
  stage: "bg-gold text-bg",
  alternance: "bg-emerald-400 text-bg",
  entrepreneurial: "bg-blue-400 text-bg",
};

const visibleExperiences = experiences.filter(
  ({ type }) => type !== "stage" && type !== "alternance",
);

export default function Parcours() {
  const { t } = useTranslation();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const localizedExperiences = visibleExperiences.map((experience) => {
    if (!experience.projectId) return experience;

    const key = `journey.project_experiences.${experience.projectId}`;
    return {
      ...experience,
      role: t(`${key}.role`, { defaultValue: experience.role }),
      period: t(`${key}.period`, { defaultValue: experience.period }),
      description: t(`${key}.description`, { defaultValue: experience.description }),
      missions: t(`${key}.missions`, {
        returnObjects: true,
        defaultValue: experience.missions,
      }) as string[],
      result: t(`${key}.result`, { defaultValue: experience.result }),
    };
  });

  const typeLabel = (type: string) => {
    const map: Record<string, string> = {
      projet: t("journey.type_projet"),
      pro: t("journey.type_pro"),
      stage: t("journey.type_stage"),
      alternance: t("journey.type_alternance"),
      entrepreneurial: t("journey.type_entrepreneurial"),
    };
    return map[type] ?? type;
  };

  const toggleExpand = (i: number) => {
    setExpandedIndex(expandedIndex === i ? null : i);
  };

  return (
    <section id="parcours" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">
            {t("journey.section_label")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t("journey.title")}{" "}
            <span className="gradient-text">{t("journey.title_accent")}</span>
          </h2>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experiences */}
          <div>
            <h3 className="font-display font-bold text-foreground text-xl mb-8 flex items-center gap-2">
              <span className="text-accent">▸</span> {t("journey.experiences")}
            </h3>
            <div className="space-y-0 relative">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent" />
              {localizedExperiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-10 pb-8 last:pb-0"
                >
                  {/* Dot */}
                  <div
                    className={`absolute left-0 top-1 w-6 h-6 rounded-full border bg-bg flex items-center justify-center transition-colors ${
                      expandedIndex === i
                        ? "border-accent bg-accent/10"
                        : "border-accent/40"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full transition-colors ${
                        expandedIndex === i ? "bg-accent" : "bg-accent/60"
                      }`}
                    />
                  </div>

                  <button
                    type="button"
                    aria-expanded={expandedIndex === i}
                    onClick={() => toggleExpand(i)}
                    className="w-full text-left space-y-2 cursor-pointer group"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                          typeColors[exp.type]
                        }`}
                      >
                        {typeLabel(exp.type)}
                      </span>
                      <span className="text-xs font-mono text-muted">
                        {exp.period}
                      </span>
                      <span
                        className={`ml-auto text-xs text-muted transition-transform duration-200 ${
                          expandedIndex === i ? "rotate-180" : ""
                        }`}
                      >
                        ▾
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-foreground group-hover:text-accent transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-accent/80">
                      {exp.org}
                    </p>
                    <p className="text-xs text-muted">
                      {exp.location} — {exp.description}
                    </p>
                  </button>

                  {/* Accordion detail */}
                  <AnimatePresence>
                    {expandedIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 p-4 rounded-xl border border-accent/20 bg-accent/5 space-y-3">
                          {/* Missions */}
                          <div>
                            <p className="text-xs font-mono text-accent uppercase tracking-widest mb-2">
                              {t("journey.missions")}
                            </p>
                            <ul className="space-y-1.5">
                              {exp.missions.map((m, j) => (
                                <li
                                  key={j}
                                  className="text-xs text-foreground/80 flex items-start gap-2"
                                >
                                  <span className="w-1 h-1 rounded-full bg-accent/60 flex-shrink-0 mt-1.5" />
                                  {m}
                                </li>
                              ))}
                            </ul>
                          </div>
                          {/* Stack */}
                          <div>
                            <p className="text-xs font-mono text-accent uppercase tracking-widest mb-2">
                              {t("journey.detail_stack")}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {exp.stack.map((s) => (
                                <span
                                  key={s}
                                  className="text-xs font-mono px-2 py-0.5 rounded-full border border-accent/20 text-accent/80"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                          {/* Result */}
                          <div>
                            <p className="text-xs font-mono text-accent uppercase tracking-widest mb-1">
                              {t("journey.result")}
                            </p>
                            <p className="text-xs text-foreground/70">
                              {exp.result}
                            </p>
                          </div>
                          {exp.projectId && (
                            <Link
                              href={`/projets/${exp.projectId}`}
                              className="inline-flex text-sm font-semibold text-accent hover:underline"
                            >
                              {t("journey.case_study")}
                            </Link>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display font-bold text-foreground text-xl mb-8 flex items-center gap-2">
              <span className="text-gold">▸</span> {t("journey.education")}
            </h3>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="p-6 rounded-2xl border border-border/50 bg-bg-card hover:border-gold/30 transition-colors group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-gold uppercase tracking-widest">
                        {edu.level}
                      </span>
                      <h4 className="font-display font-bold text-foreground leading-tight">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-muted">{edu.school}</p>
                    </div>
                    <span className="flex-shrink-0 text-xs font-mono text-muted whitespace-nowrap">
                      {edu.period}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Availability card */}
            <FadeUp
              delay={0.2}
              className="mt-6 p-6 rounded-2xl border border-accent/30 bg-accent/5"
            >
              <p className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
                {t("journey.availability_label")}
              </p>
              <p className="font-display font-bold text-foreground">
                {t("hero.search_region")}
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
