// src/components/landing/NavbarLanding.tsx
"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Optionnel, si vous avez un logo
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi'; // Icônes pour le menu mobile

const NavbarLanding: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navLinks = [
    { href: '#features', label: 'Fonctionnalités' },
    // { href: '#pricing', label: 'Tarifs' }, // Si applicable un jour
    // { href: '/blog', label: 'Blog' }, // Si applicable un jour
    { href: '/about-alice', label: 'À Propos d\'Alice' }, // Une page qui explique plus le projet
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full z-50 top-0">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo / Nom du Projet */}
          <Link href="/" className="flex items-center text-2xl font-bold text-blue-600 hover:text-blue-700">
            {/* Optionnel: Logo Image */}
            <Image
              src="/assets/images/alice.png" // Logo pour fond clair
              alt="Alice Logo"
              width={35}
              height={35}
              className="mr-2"
            />
            Alice
          </Link>

          {/* Liens de Navigation pour Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-gray-600 hover:text-blue-600 transition duration-300"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/login"
              className="text-gray-600 hover:text-blue-600 transition duration-300"
            >
              Connexion
            </Link>
            <Link
              href="/register"
              className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition duration-300 shadow"
            >
              S'inscrire
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="text-gray-600 hover:text-blue-600 focus:outline-none focus:text-blue-600"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <ul className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block text-gray-700 hover:text-blue-600 py-2"
                    onClick={() => setIsMobileMenuOpen(false)} // Fermer le menu au clic
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/login"
                  className="block text-gray-700 hover:text-blue-600 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Connexion
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="block w-full text-center bg-blue-600 text-white px-5 py-3 rounded-md hover:bg-blue-700 transition duration-300 shadow"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  S'inscrire
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavbarLanding;