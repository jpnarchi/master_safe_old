import React from 'react';
import { usePrefs } from '../lib/prefs';

// Piezas que comparten las páginas nuevas (Niveles, Garantías, Seminuevos,
// Arrendamiento): encabezado, llamada a contacto y nota de pendiente.

/**
 * Encabezado de página, con el mismo estilo que el de Servicios.
 * Con `image`, la foto va de fondo con un degradado verde para que el texto se lea.
 */
export const PageHeader = ({
  title,
  subtitle,
  image,
  imagePosition = 'center',
}: {
  title: string;
  subtitle: string;
  image?: string;
  imagePosition?: string;
}) => (
  <div className={`relative overflow-hidden bg-brand-green-dark ${image ? 'on-photo' : ''}`}>
    {image && (
      <>
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: imagePosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark via-brand-green-dark/85 to-brand-green-dark/40" />
      </>
    )}
    <div className="relative container mx-auto px-4 md:px-8 py-24 md:py-32">
      <div className="max-w-3xl">
        <h1 className="text-4xl sm:text-5xl md:text-7xl break-words text-white font-light mb-6 tracking-tight uppercase">
          {title}
        </h1>
        <div className="h-1 w-32 bg-white mb-8" />
        <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide max-w-2xl">
          {subtitle}
        </p>
      </div>
    </div>
  </div>
);

/** Llamada a contacto al final de una página. */
export const PageCta = ({ title, text, button }: { title: string; text: string; button: string }) => (
  <div className="bg-brand-green-dark py-24">
    <div className="container mx-auto px-4 md:px-8 text-center">
      <h2 className="text-3xl md:text-4xl brand-heading mb-6">{title}</h2>
      <p className="text-lg brand-subheading max-w-2xl mx-auto mb-10">{text}</p>
      <a href="#contacto" className="brand-button inline-block">
        {button}
      </a>
    </div>
  </div>
);

/**
 * BORRADOR. Marca a la vista un dato que falta confirmar con el cliente.
 * Antes de publicar no debe quedar ninguno: buscar "<Pendiente" en src/.
 */
export const Pendiente = ({ children }: { children: React.ReactNode }) => {
  const { t } = usePrefs();
  return (
    <div className="rounded-lg border border-dashed border-white/40 bg-white/[0.04] px-5 py-4 text-sm text-white/80">
      <span className="mr-2 font-medium uppercase tracking-wider text-white">
        {t('Borrador · por confirmar:', 'Draft · to be confirmed:')}
      </span>
      {children}
    </div>
  );
};
