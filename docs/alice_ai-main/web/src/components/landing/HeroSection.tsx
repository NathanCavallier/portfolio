// src/components/landing/HeroSection.tsx
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HeroSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Optionnel: Logo */}
          {/* <Image src="/assets/images/logo_alice_light.svg" alt="Alice Logo" width={100} height={100} className="mx-auto mb-6" /> */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Alice : Votre Assistante Personnelle Intelligente et Contextuelle
          </h1>
          <p className="text-lg md:text-xl mb-10 text-indigo-100 max-w-2xl mx-auto">
            Centralisez vos idées, tâches, projets, et pensées avec une IA qui vous comprend vraiment.
          </p>
          <div className="space-x-4">
            <Link
              href="/register" // Ou /login si l'utilisateur est plus susceptible d'avoir déjà un compte
              className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 text-lg"
            >
              Commencer Gratuitement
            </Link>
            {/* <Link
              href="#features"
              className="bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition duration-300 text-lg"
            >
              Découvrir Plus
            </Link> */}
          </div>
        </div>
        {/* Image d'illustration (optionnelle mais fortement recommandée) */}
        <div className="mt-16 md:mt-24 max-w-3xl mx-auto">
          {/* Remplacez par une image de votre UI ou une illustration conceptuelle */}
          <Image
            src="/assets/images/alice.png" // Créez cette image
            alt="Alice Showcase"
            width={1200}
            height={675}
            className="rounded-lg shadow-2xl object-cover"
            priority // Pour un chargement plus rapide du LCP
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;