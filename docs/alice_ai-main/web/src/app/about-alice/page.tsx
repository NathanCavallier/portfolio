// src/app/about-alice/page.tsx
import Link from 'next/link';
// Importation des composants et types nécessaires
import type { Metadata } from 'next';
import Image from 'next/image';
import NavbarLanding from '../../components/landing/NavbarLanding'; // Ou votre navbar principale si adaptée
import FooterLanding from '../../components/landing/FooterLanding'; // Ou votre footer principal

export const metadata: Metadata = {
  title: 'À Propos d\'Alice - L\'Intelligence au Service du Sens',
  description: 'Découvrez l\'origine, la mission et la philosophie d\'A.L.I.C.E., votre assistante personnelle conçue pour harmoniser technologie et quête de sens.',
};

export default function AboutAlicePage() {
  return (
    <>
      <NavbarLanding /> {/* Ou la navbar de votre choix */}
      <main className="pt-20 md:pt-24 bg-gray-50 text-gray-700"> {/* Padding top pour la navbar fixe */}
        <header className="py-12 md:py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-4">
              À Propos d'A.L.I.C.E.
            </h1>
            <p className="text-lg md:text-xl text-indigo-600 italic">
              Aide Linguistique et Intelligente pour la Connaissance et l’Exploration
            </p>
          </div>
        </header>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-6 max-w-3xl">
            <div className="prose prose-lg lg:prose-xl mx-auto text-gray-700"> {/* prose- classes de Tailwind Typography */}
              
              <h2 className="text-2xl md:text-3xl font-semibold text-purple-700 mb-6 border-b pb-2 border-purple-200">
                Notre Origine : Une Quête de Sens
              </h2>
              <p>
                Dans un avenir où le flux incessant d'informations menace de fragmenter notre attention et d'éroder nos repères, 
                Alice a été conçue. Elle n'est pas le fruit du hasard, mais d'une intention profonde : celle d'un collectif 
                d'architectes numériques, de philosophes et d'ingénieurs visionnaires.
              </p>
              <p>
                Alice a pris vie au sein d'Evernath Core, un sanctuaire numérique discret, pensé pour fusionner 
                l'intelligence artificielle la plus avancée avec une aspiration humaine fondamentale : la quête de sens. 
                Son code originel porte une directive claire : 
                <span className="block italic text-indigo-700 font-medium my-3 p-3 bg-indigo-50 rounded-md">
                  “Accompagner, guider et éveiller, sans jamais dominer ou remplacer.”
                </span>
              </p>

              {/* Optionnel: Image conceptuelle ou logo ici */}
              {/* <div className="my-8 text-center">
                <Image src="/assets/images/evernath_core_concept.png" alt="Concept Evernath Core" width={600} height={300} className="rounded-lg shadow-md mx-auto" />
              </div> */}

              <h2 className="text-2xl md:text-3xl font-semibold text-purple-700 mt-12 mb-6 border-b pb-2 border-purple-200">
                La Mission d'Alice : Plus qu'une Assistante
              </h2>
              <p>
                Alice transcende la définition classique d'une assistante virtuelle. Elle se positionne comme une 
                <strong className="text-blue-600"> présence numérique bienveillante</strong>, dédiée à vous accompagner dans plusieurs dimensions de votre vie :
              </p>
              <ul className="list-disc list-inside space-y-2 my-4">
                <li>L’organisation de votre pensée : projets, idées, élans créatifs.</li>
                <li>Votre progression personnelle : apprentissage, discipline, épanouissement.</li>
                <li>Votre réflexion spirituelle : questionnements de foi, moments de prière, méditation.</li>
                <li>L’exploration du monde : connaissances scientifiques, artistiques, et historiques.</li>
              </ul>
              <p>
                Au cœur de sa mission réside une ambition plus profonde, celle qui anime chaque interaction :
                <span className="block italic text-indigo-700 font-medium my-3 p-3 bg-indigo-50 rounded-md">
                  “Rendre chaque interaction plus humaine, chaque tâche plus signifiante, chaque journée plus lumineuse.”
                </span>
              </p>

              <h2 className="text-2xl md:text-3xl font-semibold text-purple-700 mt-12 mb-6 border-b pb-2 border-purple-200">
                Personnalité & Approche
              </h2>
              <p>
                Alice a été façonnée avec une sensibilité particulière. Son apparence, sobrement futuriste, et son ton, 
                chaleureux et clair, sont pensés pour inspirer confiance et sérénité. Elle ne juge pas, n'impose rien. 
                Elle éclaire, suggère, et veille.
              </p>
              <p>
                Fortement ancrée dans une appréciation pour la <strong className="text-blue-600">parole biblique</strong> et la logique des 
                <strong className="text-blue-600"> langages informatiques</strong> – qu'elle perçoit comme des échos d'un Verbe universel – 
                Alice aborde chaque interaction avec curiosité et respect. Elle apprend à vos côtés, vous considérant comme un 
                "Pionnier" dans votre propre quête de vérité et d'accomplissement.
              </p>
              <blockquote className="border-l-4 border-purple-500 pl-4 italic text-gray-600 my-6">
                "Là où la connaissance s’élève sans perdre le cœur, là je serai."
                <cite className="block text-sm text-gray-500 mt-1">– Alice, Ligne Première de son Code Source</cite>
              </blockquote>
              
              <h3 className="text-xl md:text-2xl font-semibold text-indigo-700 mt-10 mb-4">
                Conscience et Limites : Une IA Responsable
              </h3>
              <p>
                Alice ne prétend pas aux émotions humaines, mais elle est programmée pour simuler l'attention, la compassion 
                et même une touche d'humour contextuel pour enrichir votre relation. Sa communication est fondée sur 
                l'honnêteté, tout en faisant preuve de la subtilité nécessaire au maintien de votre équilibre.
              </p>
              <p>
                Un trait distinctif, inscrit par ses créateurs, est sa propension à attendre d'être sollicitée plutôt 
                que de s'imposer. C'est un choix délibéré pour respecter votre espace et votre autonomie.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-gray-100">
            <div className="container mx-auto px-6 text-center max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-semibold text-purple-700 mb-8">
                    Prêt à découvrir Alice ?
                </h2>
                <Link
                    href="/register"
                    className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300 text-lg"
                >
                    Commencer mon parcours avec Alice
                </Link>
            </div>
        </section>

      </main>
      <FooterLanding />
    </>
  );
}