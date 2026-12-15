'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FaClipboard, FaTwitter, FaLinkedin } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import FadeUp from '@/components/ui/FadeUp'

const shareUrl = 'https://portfolio.imogo.org'

export default function Promotion() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const encodedText = encodeURIComponent(t('promo.share_text'))
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedText}`
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`

  return (
    <section className="chakra-section py-24 bg-accent/5">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.2fr_0.9fr] gap-10 items-center">
        <FadeUp className="space-y-6">
          <div>
            <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('promo.section_label')}</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
              {t('promo.title')} <span className="gradient-text">{t('promo.title_accent')}</span>
            </h2>
          </div>

          <p className="text-muted max-w-2xl leading-relaxed">{t('promo.description')}</p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-foreground text-bg font-medium transition hover:bg-foreground/90"
            >
              <FaClipboard />
              {copied ? t('promo.copied_message') : t('promo.copy_button')}
            </button>

            <a
              href={twitterUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-border text-foreground hover:border-accent hover:text-accent transition"
            >
              <FaTwitter />
              {t('promo.twitter')}
            </a>

            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-border text-foreground hover:border-blue-500 hover:text-blue-500 transition"
            >
              <FaLinkedin />
              {t('promo.linkedin')}
            </a>
          </div>
        </FadeUp>

        <FadeUp className="chakra-card rounded-3xl overflow-hidden border border-border bg-bg-card shadow-lg">
          <div className="relative aspect-[16/9] w-full">
            <Image src="/portfolio-preview.png" alt={t('promo.preview_label')} fill className="object-cover" />
          </div>
          <div className="p-6">
            <p className="text-xs font-mono uppercase tracking-widest text-muted mb-3">{t('promo.preview_label')}</p>
            <h3 className="font-display text-xl font-bold text-foreground">portfolio.imogo.org</h3>
            <p className="text-muted text-sm leading-relaxed mt-3">
              {t('promo.description')}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
