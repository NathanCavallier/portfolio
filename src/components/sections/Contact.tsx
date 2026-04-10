'use client'

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/portfolio'
import { sendContactMessage } from '@/lib/contact'
import FadeUp from '@/components/ui/FadeUp'
// imports des icones pour les contacts (email, téléphone, localisation, LinkedIn)
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    const result = await sendContactMessage(form)
    setStatus(result.success ? 'success' : 'error')
    if (result.success) setForm({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: <FaEnvelope />, labelKey: 'contact.email_label', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <FaPhone />, labelKey: 'contact.phone_label', value: profile.phone, href: `tel:${profile.phone}` },
    { icon: <FaMapMarkerAlt />, labelKey: 'contact.location_label', value: profile.location, href: null },
    { icon: <FaLinkedin />, labelKey: 'contact.linkedin_label', value: 'nathan-imogo', href: profile.linkedin },
  ]

  const inputClass = 'w-full px-4 py-3 rounded-xl border border-border/50 bg-bg-card text-foreground text-sm font-body placeholder:text-muted/50 focus:outline-none focus:border-accent/50 focus:bg-bg-hover transition-all'

  return (
    <section id="contact" className="py-24 bg-bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('contact.section_label')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t('contact.title')} <span className="gradient-text">{t('contact.title_accent')}</span>
          </h2>
          <p className="text-muted max-w-md leading-relaxed">{t('contact.description')}</p>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <FadeUp delay={0.1} className="space-y-8">
            <div className="space-y-4">
              {contactInfo.map(({ icon, labelKey, value, href }) => (
                <div key={labelKey} className="flex items-center gap-4 p-4 rounded-2xl border border-border/50 bg-bg-card group hover:border-accent/20 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-mono text-sm flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted">{t(labelKey)}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* CV download */}
            <div className="p-6 rounded-2xl border border-gold/30 bg-gold/5 space-y-3">
              <p className="font-display font-bold text-foreground">{t('contact.cv_title')}</p>
              <div className="flex flex-col gap-2">
                <a href="/Nathan_CV_Stage_Developpeur.pdf" download className="flex items-center gap-2 text-sm font-mono text-gold hover:text-foreground transition-colors">
                  {t('contact.cv_stage')}
                </a>
                <a href="/Nathan_CV_Alternance_Developpeur.pdf" download className="flex items-center gap-2 text-sm font-mono text-gold hover:text-foreground transition-colors">
                  {t('contact.cv_alt')}
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-muted mb-2">{t('contact.form_name')}</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder={t('contact.form_name_ph')} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-mono text-muted mb-2">{t('contact.form_email')}</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder={t('contact.form_email_ph')} className={inputClass} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-2">{t('contact.form_subject')}</label>
                <input name="subject" value={form.subject} onChange={handleChange} required placeholder={t('contact.form_subject_ph')} className={inputClass} />
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-2">{t('contact.form_message')}</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder={t('contact.form_message_ph')} className={`${inputClass} resize-none`} />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 bg-accent text-bg font-display font-bold rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? t('contact.form_sending') : t('contact.form_submit')}
              </button>

              {status === 'success' && (
                <p className="text-sm text-emerald-400 font-mono text-center">{t('contact.form_success')}</p>
              )}
              {status === 'error' && (
                <p className="text-sm text-red-400 font-mono text-center">{t('contact.form_error')}</p>
              )}
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
