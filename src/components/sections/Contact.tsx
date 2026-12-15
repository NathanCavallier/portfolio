"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { profile } from "@/data/portfolio";
import FadeUp from "@/components/ui/FadeUp";
import {
  FaDownload,
  FaEnvelope,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaTimes,
} from "react-icons/fa";

export default function Contact() {
  const { t } = useTranslation();
  const [selectedCV, setSelectedCV] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedCV) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCV(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedCV]);

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      labelKey: "contact.email_label",
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: <FaPhone />,
      labelKey: "contact.phone_label",
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
    {
      icon: <FaMapMarkerAlt />,
      labelKey: "contact.search_region_label",
      value: t("hero.search_region"),
      href: null,
    },
    {
      icon: <FaLinkedin />,
      labelKey: "contact.linkedin_label",
      value: "nathan-imogo",
      href: profile.linkedin,
    },
  ];

  return (
    <section id="contact" className="chakra-section py-24 bg-bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">
            {t("contact.section_label")}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t("contact.title")}{" "}
            <span className="gradient-text">{t("contact.title_accent")}</span>
          </h2>
          <p className="text-muted max-w-md leading-relaxed">
            {t("contact.description")}
          </p>
        </FadeUp>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <FadeUp delay={0.1} className="grid gap-4 sm:grid-cols-2">
            {contactInfo.map(({ icon, labelKey, value, href }) => (
              <div
                key={labelKey}
                className="chakra-card flex items-center gap-4 p-4 rounded-2xl border border-border/50 bg-bg-card hover:border-accent/20 transition-colors"
              >
                <span aria-hidden="true" className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent text-sm shrink-0">
                  {icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted">{t(labelKey)}</p>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-foreground hover:text-accent transition-colors break-words"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-foreground">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </FadeUp>

          <FadeUp delay={0.2} className="chakra-card p-6 rounded-2xl border border-gold/30 bg-gold/5 space-y-3">
            <p className="font-display font-bold text-foreground">{t("contact.cv_title")}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 text-sm font-mono text-gold hover:text-foreground transition-colors"
              >
                <FaDownload aria-hidden="true" />
                {t("contact.cv_download")}
              </a>
              <button
                type="button"
                onClick={() => setSelectedCV(profile.cv)}
                className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-2 text-sm font-mono text-gold transition hover:bg-gold/10"
              >
                {t("contact.cv_preview")}
              </button>
            </div>
          </FadeUp>
        </div>
      </div>
      {selectedCV && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-title"
          onClick={() => setSelectedCV(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-full overflow-hidden rounded-3xl bg-white dark:bg-gray-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCV(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-sm transition hover:bg-white dark:bg-gray-900/90 dark:text-white"
              aria-label={t("contact.cv_close")}
            >
              <FaTimes aria-hidden="true" />
            </button>
            <iframe
              src={selectedCV}
              title={t("contact.cv_preview_title")}
              className="h-[80vh] w-full bg-gray-100 dark:bg-gray-900"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-900">
              <span id="cv-preview-title" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("contact.cv_preview_title")}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={selectedCV}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
                >
                  {t("contact.cv_open")}
                </a>
                <a
                  href={selectedCV}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
                >
                  {t("contact.cv_download")}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
