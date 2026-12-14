import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Idioma (ES / EN) y tema (oscuro / claro). Los cambian los botones del pie
// y se recuerdan en el navegador del visitante.

export type Lang = 'es' | 'en';
export type Theme = 'dark' | 'light';

interface Prefs {
  lang: Lang;
  theme: Theme;
  toggleLang: () => void;
  toggleTheme: () => void;
  /** Devuelve el texto en el idioma activo: t('Contacto', 'Contact') */
  t: (es: string, en: string) => string;
}

const read = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value as T) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
};

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Navegación privada sin almacenamiento: la preferencia dura la sesión.
  }
};

const PrefsContext = createContext<Prefs | null>(null);

export const PrefsProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => read('ms-lang', ['es', 'en'] as const, 'es'));
  const [theme, setTheme] = useState<Theme>(() => read('ms-theme', ['dark', 'light'] as const, 'dark'));

  useEffect(() => {
    document.documentElement.lang = lang;
    save('ms-lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#ffffff' : '#0F3026');
    save('ms-theme', theme);
  }, [theme]);

  const toggleLang = useCallback(() => setLang((l) => (l === 'es' ? 'en' : 'es')), []);
  const toggleTheme = useCallback(() => setTheme((c) => (c === 'dark' ? 'light' : 'dark')), []);
  const t = useCallback((es: string, en: string) => (lang === 'en' ? en : es), [lang]);

  return (
    <PrefsContext.Provider value={{ lang, theme, toggleLang, toggleTheme, t }}>
      {children}
    </PrefsContext.Provider>
  );
};

export const usePrefs = (): Prefs => {
  const prefs = useContext(PrefsContext);
  if (!prefs) throw new Error('usePrefs se usa dentro de <PrefsProvider>');
  return prefs;
};
