import React from 'react';
import { Feather, Layers, Car, Ruler } from 'lucide-react';
import { usePrefs } from '../lib/prefs';

// Sección "¿Qué es Master Safe?" de la portada (punto 4 de AST-11).
// Texto principal de Bruno (2-dic). Los cuatro recuadros salen de textos que
// ya estaban en el sitio. Bruno pidió NO publicar número de unidades
// blindadas ni certificaciones corporativas.

const differentiators: { icon: React.ElementType; title: [string, string]; text: [string, string] }[] = [
  {
    icon: Feather,
    title: ['Blindaje ligero', 'Lightweight armoring'],
    text: [
      'El blindaje más ligero del mercado, con mínimo impacto en el rendimiento del vehículo.',
      'The lightest armoring on the market, with minimal impact on the vehicle’s performance.'
    ]
  },
  {
    icon: Layers,
    title: ['Cristales PG Products', 'PG Products glass'],
    text: [
      'Cristal blindado SUPER SLIM, reconocido mundialmente por su calidad y resistencia.',
      'SUPER SLIM armored glass, recognized worldwide for its quality and strength.'
    ]
  },
  {
    icon: Car,
    title: ['Diseño original', 'Original design'],
    text: [
      'Mantenemos la estética, la ingeniería y la funcionalidad original de tu vehículo.',
      'We preserve your vehicle’s original look, engineering and functionality.'
    ]
  },
  {
    icon: Ruler,
    title: ['Precisión CNC', 'CNC precision'],
    text: [
      'Corte y ajuste milimétrico de cada pieza, a la medida de cada modelo.',
      'Millimeter-precise cutting and fitting of every part, made to measure for each model.'
    ]
  }
];

const AboutIntro = () => {
  const { t } = usePrefs();

  return (
    <section className="py-24 bg-brand-green">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <div className="mb-8 h-px w-16 bg-white/40" />
            <h2 className="text-3xl md:text-4xl brand-heading mb-8">
              {t('¿Qué es Master Safe?', 'What is Master Safe?')}
            </h2>
            <p className="text-lg brand-text mb-6">
              {t(
                'Master Safe es una empresa mexicana especializada en blindaje automotriz desde 2017, dedicada al desarrollo e integración de soluciones de protección balística para clientes particulares, empresas e instituciones.',
                'Master Safe is a Mexican company specializing in automotive armoring since 2017, dedicated to developing and integrating ballistic protection solutions for individual clients, companies and institutions.'
              )}
            </p>
            <p className="text-lg brand-text mb-6">
              {t(
                'Nuestra filosofía se basa en combinar seguridad, ingeniería, tecnología y materiales de alta calidad, procurando conservar la estética original, funcionalidad, comodidad y desempeño de cada vehículo.',
                'Our philosophy is based on combining safety, engineering, technology and high-quality materials, while preserving the original look, functionality, comfort and performance of each vehicle.'
              )}
            </p>
            <p className="text-lg brand-text mb-8">
              {t(
                'Buscamos ofrecer una experiencia integral, desde la asesoría inicial y selección del nivel de protección hasta la entrega del vehículo y su posterior mantenimiento.',
                'We aim to offer a complete experience, from the initial consultation and choice of protection level to the delivery of the vehicle and its ongoing maintenance.'
              )}
            </p>
            <p className="mb-10 text-xl brand-heading">
              {t('Perfección en Blindaje.', 'Perfection in Armoring.')}
            </p>
            <a href="#nosotros" className="brand-button inline-block">
              {t('Conócenos →', 'About us →')}
            </a>
          </div>

          <div>
          <div className="mb-px aspect-[4/3] overflow-hidden rounded-t-lg border border-b-0 border-white/10">
            <img
              src="/drive/tahoe-frente-34.jpg"
              alt={t('Chevrolet Tahoe blindada por Master Safe', 'Chevrolet Tahoe armored by Master Safe')}
              loading="lazy"
              className="h-full w-full object-cover object-[center_60%]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-b-lg border border-white/10 bg-white/10">
            {differentiators.map((item) => (
              <div key={item.title[0]} className="bg-brand-green p-8">
                <item.icon size={28} strokeWidth={1.25} className="text-white mb-6" />
                <h3 className="text-base brand-heading mb-3">{t(...item.title)}</h3>
                <p className="brand-text text-sm leading-relaxed">{t(...item.text)}</p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
