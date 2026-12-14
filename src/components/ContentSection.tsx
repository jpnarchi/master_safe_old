import React from 'react';
import { usePrefs } from '../lib/prefs';

interface ContentSectionProps {
  image: string;
  title: string;
  subtitle: string;
  imageLeft?: boolean;
}

const ContentSection: React.FC<ContentSectionProps> = ({
  image,
  title,
  subtitle,
  imageLeft = true
}) => {
  const { t } = usePrefs();
  return (
    // Alto según el contenido (no según la ventana), para que al hacer zoom
    // la foto y el fondo crezcan o se achiquen juntos.
    <section className={`py-12 md:py-16 ${imageLeft ? 'bg-brand-green-dark' : 'bg-brand-green'}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
          imageLeft ? '' : 'md:flex-row-reverse'
        }`}>
          <div className={`${imageLeft ? '' : 'md:order-2'}`}>
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-lg"
            />
          </div>
          <div className={`${imageLeft ? '' : 'md:order-1'} px-4 md:px-8 text-center md:text-left`}>
            <h2 className="text-2xl md:text-3xl brand-heading mb-4">{title}</h2>
            <p className="text-base md:text-lg brand-subheading mb-8">{subtitle}</p>
            <a href="#contacto" className="brand-button inline-block">
              {t('CONTÁCTANOS →', 'CONTACT US →')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;