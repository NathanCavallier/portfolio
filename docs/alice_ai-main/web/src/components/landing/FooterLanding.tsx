// src/components/landing/FooterLanding.tsx
"use client";

const FooterLanding: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-8 bg-gray-800 text-gray-400">
      <div className="container mx-auto px-6 text-center">
        <p>© {currentYear} Alice Project par Nathan Cavalier. Tous droits réservés.</p>
        <p className="text-sm mt-2">
          Une exploration personnelle de l'assistance intelligente.
          {/* Optionnel: Liens vers GitHub, etc. */}
          {/* <a href="#" className="hover:text-white underline ml-2">GitHub</a> */}
        </p>
      </div>
    </footer>
  );
};

export default FooterLanding;