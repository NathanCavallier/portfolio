// src/components/landing/CallToActionSection.tsx
"use client";

import Link from 'next/link';

const CallToActionSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-blue-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à Rencontrer Alice ?</h2>
        <p className="text-lg md:text-xl mb-10 max-w-xl mx-auto text-indigo-100">
          Rejoignez l'aventure et commencez à construire votre espace personnel intelligent dès aujourd'
hui.
        </p>
        <Link
          href="/register"
          className="bg-white text-blue-600 font-semibold py-4 px-10 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 text-xl"
        >
          Créer mon Compte Alice
        </Link>
      </div>
    </section>
  );
};

export default CallToActionSection;