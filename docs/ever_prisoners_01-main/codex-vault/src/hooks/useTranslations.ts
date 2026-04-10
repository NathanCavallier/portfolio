import { useRouter } from 'next/router';
import { getTranslations, type Locale } from '@/locales';

export function useTranslations() {
    const router = useRouter();
    const locale = (router.locale || 'fr') as Locale;
    const t = getTranslations(locale);

    return {
        t,
        locale,
        isRTL: false, // Pour les langues RTL futures (arabe, hébreu)
        changeLanguage: (newLocale: Locale) => {
            router.push(router.pathname, router.asPath, { locale: newLocale });
        }
    };
}

// Hook pour obtenir une traduction spécifique
export function useT() {
    const { t } = useTranslations();

    return (key: string, fallback?: string): string => {
        const keys = key.split('.');
        let value: unknown = t;

        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = (value as Record<string, unknown>)[k];
            } else {
                return fallback || key;
            }
        }

        return typeof value === 'string' ? value : (fallback || key);
    };
}