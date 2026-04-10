'use client'

import { useState, useEffect } from 'react'
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut, type User } from 'firebase/auth'
import { collection, getDocs, deleteDoc, doc, orderBy, query } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import app from '@/lib/firebase'

const auth = getAuth(app)

interface Message {
  id: string
  name: string
  email: string
  subject: string
  message: string
  createdAt?: { seconds: number }
}

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      onLogin()
    } catch {
      setError('Identifiants incorrects')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="font-display text-3xl font-extrabold text-foreground text-center">Admin</h1>
        <p className="text-center text-muted text-sm">Connectez-vous pour accéder au tableau de bord.</p>

        {error && <p className="text-red-400 text-sm text-center font-mono">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl border border-border/50 bg-bg-card text-foreground text-sm focus:outline-none focus:border-accent/50"
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl border border-border/50 bg-bg-card text-foreground text-sm focus:outline-none focus:border-accent/50"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-accent text-bg font-display font-bold rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-50"
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
        <a href="/" className="block text-center text-xs text-muted hover:text-accent transition-colors font-mono">
          ← Retour au portfolio
        </a>
      </form>
    </div>
  )
}

function Dashboard({ user }: { user: User }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMessages()
  }, [])

  const loadMessages = async () => {
    setLoading(true)
    try {
      const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      setMessages(snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Message)))
    } catch {
      // Collection may not exist yet
      setMessages([])
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce message ?')) return
    await deleteDoc(doc(db, 'messages', id))
    setMessages((prev) => prev.filter((m) => m.id !== id))
  }

  const handleLogout = async () => {
    await signOut(auth)
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-border/50 bg-bg-card">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-accent">NI</span>
            <span className="text-foreground font-display font-bold">Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-muted font-mono">{user.email}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs font-mono text-red-400 hover:text-red-300 transition-colors"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Messages de contact
          </h2>
          <button
            type="button"
            onClick={loadMessages}
            className="text-xs font-mono text-accent hover:text-accent/80 transition-colors"
          >
            ↻ Rafraîchir
          </button>
        </div>

        {loading ? (
          <p className="text-muted text-sm font-mono">Chargement...</p>
        ) : messages.length === 0 ? (
          <div className="p-12 rounded-2xl border border-border/50 bg-bg-card text-center">
            <p className="text-muted font-mono text-sm">Aucun message pour le moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="p-6 rounded-2xl border border-border/50 bg-bg-card space-y-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-foreground">{msg.subject}</h3>
                    <p className="text-sm text-muted font-mono">
                      {msg.name} · {msg.email}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {msg.createdAt && (
                      <span className="text-xs text-muted font-mono">
                        {new Date(msg.createdAt.seconds * 1000).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(msg.id)}
                      className="text-xs text-red-400 hover:text-red-300 font-mono transition-colors"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                <a
                  href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                  className="inline-block text-xs font-mono text-accent hover:underline"
                >
                  Répondre →
                </a>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setChecking(false)
    })
    return unsubscribe
  }, [])

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <span className="font-mono text-muted text-sm">Chargement...</span>
      </div>
    )
  }

  if (!user) {
    return <LoginForm onLogin={() => {}} />
  }

  return <Dashboard user={user} />
}
