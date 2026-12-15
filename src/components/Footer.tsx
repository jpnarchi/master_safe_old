import { Linkedin, Moon, Sun, ArrowUp } from 'lucide-react';
import { usePrefs } from '../lib/prefs';
import { PAGES } from '../lib/pages';

const Footer = () => {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs();
  const half = Math.ceil(PAGES.length / 2);
  const columns = [PAGES.slice(0, half), PAGES.slice(half)];
  const linkClass = 'text-sm brand-text !text-white/70 hover:!text-white transition-colors';

  return (
    <footer className="bg-brand-green-dark text-white border-t border-white/10">
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Marca y misión */}
          <div className="lg:col-span-5">
            <img
              src={theme === 'light' ? '/logo_negro.png' : '/logo.png'}
              alt="MasterSafe"
              loading="lazy"
              className="h-10 w-auto mb-8"
            />
            <h3 className="text-lg brand-heading !text-white mb-4">{t('NUESTRA MISIÓN', 'OUR MISSION')}</h3>
            <p className="brand-text !text-white/70 text-sm leading-relaxed max-w-md mb-8">
              {t(
                'En Master Safe, nos dedicamos a proporcionar soluciones de blindaje automotriz de la más alta calidad, combinando innovación tecnológica con artesanía experta para garantizar la máxima seguridad y tranquilidad de nuestros clientes. Nuestro compromiso es proteger vidas manteniendo la estética y el rendimiento original de cada vehículo.',
                'At Master Safe, we are dedicated to providing automotive armoring solutions of the highest quality, combining technological innovation with expert craftsmanship to guarantee the utmost safety and peace of mind for our clients. Our commitment is to protect lives while preserving the original look and performance of every vehicle.'
              )}
            </p>
            <a
              href="https://mx.linkedin.com/company/master-safe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Linkedin size={18} strokeWidth={1.5} />
              <span className="text-sm">{t('Síguenos en LinkedIn', 'Follow us on LinkedIn')}</span>
            </a>
          </div>

          {/* Navegación */}
          <nav className="lg:col-span-4" aria-label={t('Pie de página', 'Footer')}>
            <h3 className="eyebrow mb-6">{t('Navegación', 'Navigation')}</h3>
            <div className="grid grid-cols-2 gap-x-8">
              {columns.map((column, i) => (
                <ul key={i} className="space-y-3">
                  {column.map((link) => (
                    <li key={link.hash}>
                      <a href={`#${link.hash}`} className={linkClass}>
                        {t(link.es, link.en)}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </nav>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-6">{t('Contacto', 'Contact')}</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+527222411126" className={linkClass}>+52 722 241 1126</a>
              </li>
              <li>
                <a href="mailto:info@mastersafe.com" className={linkClass}>info@mastersafe.com</a>
              </li>
              <li className="text-sm brand-text !text-white/70 leading-relaxed">
                Premium Park Lerma<br />
                Toluca de Lerdo, Estado de México
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm brand-text !text-white/60">
              © {new Date().getFullYear()} Master Safe.{' '}
              {t('Todos los derechos reservados.', 'All rights reserved.')}
            </p>
            <a
              href="https://astrawebdevelopers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs brand-text !text-white/40 hover:!text-white/80 transition-colors"
            >
              {t('Creado por Astra Web Developers', 'Created by Astra Web Developers')}
            </a>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleLang}
              className="text-sm brand-text !text-white/50 hover:!text-white transition-colors p-2"
              aria-label={t('Cambiar a inglés', 'Switch to Spanish')}
            >
              <span className={lang === 'en' ? 'text-white' : ''}>EN</span>
              {' / '}
              <span className={lang === 'es' ? 'text-white' : ''}>ES</span>
            </button>
            <button
              onClick={toggleTheme}
              className="text-white/70 hover:text-white transition-colors p-2"
              aria-label={
                theme === 'dark'
                  ? t('Cambiar a tema claro', 'Switch to light theme')
                  : t('Cambiar a tema oscuro', 'Switch to dark theme')
              }
            >
              {theme === 'dark' ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/70 hover:text-white hover:border-white/60 transition-colors"
              aria-label={t('Volver arriba', 'Back to top')}
            >
              <ArrowUp size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
