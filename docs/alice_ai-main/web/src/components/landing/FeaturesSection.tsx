// src/components/landing/FeaturesSection.tsx
"use client";

import React from 'react';
import { FiZap, FiShield, FiEdit3, FiMessageSquare, FiSun, FiAperture } from 'react-icons/fi'; // npm install react-icons

interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="text-blue-600 mb-4 text-3xl">{icon}</div>
    <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <FiMessageSquare />,
      title: 'Interface Intelligente',
      description: "Interagissez naturellement avec Alice via la voix ou le texte, avec un avatar qui vous écoute.",
    },
    {
      icon: <FiAperture />,
      title: 'Mémoire Contextuelle',
      description: "Alice se souvient de vos préférences, projets et habitudes pour une assistance personnalisée.",
    },
    {
      icon: <FiZap />,
      title: 'Organisation & Productivité',
      description: 'Gérez vos tâches, projets et notes intelligemment. Synchronisez avec vos outils existants.',
    },
    {
      icon: <FiSun />, // Remplacer par une icône plus pertinente pour la spiritualité si besoin
      title: 'Journal Spirituel & Bien-être',
      description: 'Un espace dédié pour vos prières, méditations, et le suivi de votre parcours spirituel.',
    },
    {
      icon: <FiEdit3 />,
      title: 'Espace Créatif Unifié',
      description: 'Centralisez vos idées, scénarios, poèmes, et concepts techniques en un seul lieu.',
    },
    {
      icon: <FiShield />,
      title: 'Confidentialité & Contrôle',
      description: 'Vos données restent locales ou sur votre cloud privé. Vous gardez le contrôle.',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Une Assistante Conçue Pour Vous
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez comment Alice peut transformer votre quotidien et booster votre créativité.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureItem key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;