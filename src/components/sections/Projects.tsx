"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaFileAlt } from "react-icons/fa";
import { projects } from "@/data/portfolio";
import FadeUp from "@/components/ui/FadeUp";
import Link from "next/link";

export default function Projects() {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.filter((p) => p.featured);

  const statusClass = (status: string) => {
    if (status === "En cours") {
      return "text-accent border-accent/30 bg-accent/10";
    }
    if (status === "Terminé") {
      return "text-emerald-400 border-emerald-400/30 bg-emerald-400/10";
    }
    return "text-muted border-border";
  };

  const statusLabel = (status: string) => {
    if (status === "En cours") return t("projects.status_active");
    if (status === "Terminé") return t("projects.status_done");
    return status;
  };

  const typeColors: Record<string, string> = {
    scolaire: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    pro: "text-blue-400 border-blue-400/30 bg-blue-400/10",
    entrepreneurial: "text-purple-400 border-purple-400/30 bg-purple-400/10",
    personnel: "text-pink-400 border-pink-400/30 bg-pink-400/10",
  };

  const typeLabel = (type: string) => {
    return t(`projects.type_${type}`, { defaultValue: type });
  };

  return (
    <section id="projets" className="chakra-section py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">
            {t("projects.section_label")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t("projects.title")}{" "}
            <span className="gradient-text">{t("projects.title_accent")}</span>
          </h2>
          <p className="text-muted max-w-xl leading-relaxed">
            {t("projects.description")}
          </p>
        </FadeUp>

        {/* Featured projects */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {visible
            .filter((p) => p.featured)
            .map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="chakra-card group relative rounded-3xl border border-border/50 bg-bg-card overflow-hidden hover:border-border transition-all duration-300"
              >
                {/* Color accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
                  style={{ background: project.color }}
                />

                <div className="p-8 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-muted mb-1">
                        {t(`projects.items.${project.id}.subtitle`, {
                          defaultValue: project.subtitle,
                        })}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {project.title}
                      </h3>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <span
                        className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                          statusClass(project.status)
                        }`}
                      >
                        {statusLabel(project.status)}
                      </span>
                      {"type" in project && project.type && (
                        <span
                          className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                            typeColors[project.type] ??
                              "text-muted border-border"
                          }`}
                        >
                          {typeLabel(project.type)}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-muted text-sm leading-relaxed">
                    {t(`projects.items.${project.id}.description`, {
                      defaultValue: project.description,
                    })}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-full border border-border/40 text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projets/${project.id}`}
                    className="inline-flex items-center gap-2 text-sm font-display font-medium text-accent hover:underline mt-2"
                  >
                    <FaFileAlt aria-hidden="true" />
                    {t("projects.view_details")}
                  </Link>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Other projects grid */}
        {showAll && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.filter((p) => !p.featured).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="chakra-card group rounded-2xl border border-border/50 bg-bg-card p-6 hover:border-border transition-all duration-300"
              >
                <div
                  className="w-8 h-8 rounded-xl mb-4 flex items-center justify-center"
                  style={{
                    background: project.color + "20",
                    border: `1px solid ${project.color}40`,
                  }}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: project.color }}
                  />
                </div>
                <p className="font-mono text-xs text-muted mb-1">
                  {t(`projects.items.${project.id}.subtitle`, {
                    defaultValue: project.subtitle,
                  })}
                </p>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {project.title}
                </h3>
                {"type" in project && project.type && (
                  <span
                    className={`inline-block text-xs font-mono px-2 py-0.5 rounded-full border mb-2 ${
                      typeColors[project.type] ?? "text-muted border-border"
                    }`}
                  >
                    {typeLabel(project.type)}
                  </span>
                )}
                <p className="text-muted text-xs leading-relaxed mb-4 line-clamp-3">
                  {t(`projects.items.${project.id}.description`, {
                    defaultValue: project.description,
                  })}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2 py-0.5 rounded-full border border-border/40 text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projets/${project.id}`}
                  className="inline-flex items-center gap-2 text-xs font-display font-medium text-accent hover:underline"
                >
                  <FaFileAlt aria-hidden="true" />
                  {t("projects.view_details")}
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* Show more */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2.5 border border-border/50 text-sm font-display font-medium text-muted hover:text-foreground hover:border-border rounded-xl transition-all"
          >
            {showAll
              ? t("projects.reduce")
              : t("projects.show_all", { count: projects.length })}
          </button>
        </div>
      </div>
    </section>
  );
}
