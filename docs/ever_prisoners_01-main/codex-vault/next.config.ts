import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  i18n: {
    // Langues supportées
    locales: ['fr', 'en', 'es', 'de', 'ja'],
    // Langue par défaut
    defaultLocale: 'fr',
    // Détection automatique de la langue (false pour contrôle manuel)
    localeDetection: false,
  },
  // Configuration pour les URLs localisées
  trailingSlash: false,
  // Optimisation des images
  images: {
    domains: ['localhost'],
  },
};

export default nextConfig;
