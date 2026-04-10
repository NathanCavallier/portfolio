import { profile } from '@/data/portfolio'
import { FaLinkedin, FaEnvelope, FaCoffee } from 'react-icons/fa' // Importer les icônes pour LinkedIn et Email

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-accent">N</span>
          <span className="font-display font-bold text-accent">athan Imogo</span>
          <span className="text-muted font-mono text-xs ml-2">Full-Stack Developer</span>
        </div>

        <p className="text-xs font-mono text-muted text-center">
          Fait avec Next.js · Firebase · <FaCoffee className="inline mr-1" /> · Metz, France
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-muted hover:text-white transition-colors"
          >
            <FaLinkedin className="inline mr-1" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-xs font-mono text-muted hover:text-white transition-colors"
          >
            <FaEnvelope className="inline mr-1" />
            Email
          </a>
          <span className="text-xs font-mono text-muted">
            © {new Date().getFullYear()} Nathan Imogo
          </span>
        </div>
      </div>
    </footer>
  )
}
