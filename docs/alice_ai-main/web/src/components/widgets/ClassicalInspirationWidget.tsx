// src/components/widgets/ClassicalInspirationWidget.tsx
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import Link from 'next/link';
import Image from 'next/image';
import WidgetCapsule from './WidgetCapsule';
import { FiGift, FiMusic, FiCamera, FiBookOpen, FiRefreshCw, FiExternalLink } from 'react-icons/fi'; // Icônes pour les types d'inspiration

type InspirationType = 'art' | 'music' | 'quote' | 'place';

interface InspirationBase {
  id: string;
  type: InspirationType;
  sourceName?: string; // ex: "Rijksmuseum API", "Votre Collection"
  sourceUrl?: string; // Lien vers la source originale
}

interface ArtInspiration extends InspirationBase {
  type: 'art';
  title: string;
  artist: string;
  imageUrl: string; // URL de l'image de l'œuvre
  year?: string;
}

interface MusicInspiration extends InspirationBase {
  type: 'music';
  title: string;
  composer: string;
  era?: string; // ex: "Baroque", "Romantique"
  previewUrl?: string; // Lien vers un extrait audio
}

interface QuoteInspiration extends InspirationBase {
  type: 'quote';
  text: string;
  author: string;
}

interface PlaceInspiration extends InspirationBase {
    type: 'place';
    name: string;
    location?: string;
    imageUrl: string;
    description?: string;
}

type InspirationData = ArtInspiration | MusicInspiration | QuoteInspiration | PlaceInspiration;

const ClassicalInspirationWidget: React.FC = () => {
  const [inspiration, setInspiration] = useState<InspirationData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { fetchWithToken, isLoggedIn } = useAuth() || {};
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;

  const fetchInspiration = useCallback(async () => {
    if (!isLoggedIn || !fetchWithToken || !backendApiUrl) {
        setError("Configuration client incomplète.");
        setIsLoading(false);
        return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetchWithToken(`${backendApiUrl}/classic/inspiration-of-the-day`);
      if (!response.ok) {
        throw new Error(`Erreur ${response.status} lors de la récupération de l'inspiration.`);
      }
      const data: InspirationData = await response.json();
      setInspiration(data);
    } catch (err: any) {
      console.error("Erreur ClassicalInspirationWidget:", err);
      setError(err.message || "Impossible de charger l'inspiration.");
    } finally {
      setIsLoading(false);
    }
  }, [isLoggedIn, fetchWithToken, backendApiUrl]);

  useEffect(() => {
    fetchInspiration();
  }, [fetchInspiration]); // Dépendance à la fonction memoized

  const renderInspirationContent = () => {
    if (!inspiration) return <p className="text-gray-500">Aucune inspiration pour le moment.</p>;

    switch (inspiration.type) {
      case 'art':
        return (
          <div className="text-center">
            <Image src={inspiration.imageUrl} alt={inspiration.title} width={280} height={180} className="rounded-md mb-2 object-cover mx-auto max-h-48" />
            <h4 className="font-semibold text-md text-gray-800">{inspiration.title}</h4>
            <p className="text-sm text-gray-600">{inspiration.artist} {inspiration.year && `(${inspiration.year})`}</p>
          </div>
        );
      case 'music':
        return (
          <div>
            <FiMusic className="text-3xl text-purple-500 mx-auto mb-2" />
            <h4 className="font-semibold text-md text-gray-800 text-center">{inspiration.title}</h4>
            <p className="text-sm text-gray-600 text-center">{inspiration.composer} {inspiration.era && `(${inspiration.era})`}</p>
            {inspiration.previewUrl && <a href={inspiration.previewUrl} target="_blank" rel="noopener noreferrer" className="block text-center text-blue-500 hover:underline text-xs mt-1">Écouter un extrait</a>}
          </div>
        );
      case 'quote':
        return (
          <blockquote className="italic text-gray-700 text-center">
            <p>"{inspiration.text}"</p>
            <cite className="block text-sm text-gray-500 mt-1">- {inspiration.author}</cite>
          </blockquote>
        );
      case 'place':
        return (
            <div className="text-center">
                <Image src={inspiration.imageUrl} alt={inspiration.name} width={280} height={180} className="rounded-md mb-2 object-cover mx-auto max-h-48" />
                <h4 className="font-semibold text-md text-gray-800">{inspiration.name}</h4>
                <p className="text-sm text-gray-600">{inspiration.location}</p>
            </div>
        );
      default:
        return <p className="text-gray-500">Type d'inspiration inconnu.</p>;
    }
  };

  return (
    <WidgetCapsule
      title="Inspiration Classique"
      icon={<FiGift />}
      isLoading={isLoading}
      error={error}
      onRetry={fetchInspiration}
      className="min-h-[250px] flex flex-col" // Assurer que le widget peut s'étendre
    >
      <div className="flex-grow flex flex-col justify-center items-center">
        {renderInspirationContent()}
      </div>
      {inspiration?.sourceUrl && (
        <div className="mt-auto pt-2 text-xs text-gray-500 text-right border-t mt-2">
          <a href={inspiration.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 inline-flex items-center">
            Source: {inspiration.sourceName || "Voir plus"} <FiExternalLink className="ml-1" />
          </a>
        </div>
      )}
       <button 
            onClick={() => fetchInspiration()} 
            title="Nouvelle inspiration"
            className="absolute top-4 right-12 p-1 text-gray-400 hover:text-blue-500" // Ajuster le positionnement
            disabled={isLoading}
        >
            <FiRefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
        </button>
    </WidgetCapsule>
  );
};

export default ClassicalInspirationWidget;