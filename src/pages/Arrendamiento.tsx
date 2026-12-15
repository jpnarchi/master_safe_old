import React from 'react';
import { User, Building2, Car, ShieldCheck, Route, Users } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { PageHeader, PageCta } from '../components/PageParts';
import ConoceMas from '../components/ConoceMas';
import { usePrefs } from '../lib/prefs';
import { whatsappLink } from '../lib/contact';

// Página "Arrendamiento" (punto 9 de AST-11).
// Bruno (2-dic): solo dar a conocer el servicio, para particulares y empresas.
// NO publicar plazos, requisitos, mensualidades ni condiciones comerciales.

const audiences: { icon: React.ElementType; title: [string, string]; text: [string, string] }[] = [
  {
    icon: User,
    title: ['Particulares', 'Individuals'],
    text: [
      'Para quienes buscan protección para su día a día y el de su familia.',
      'For those seeking protection in their daily life and their family’s.'
    ]
  },
  {
    icon: Building2,
    title: ['Empresas', 'Companies'],
    text: [
      'Para organizaciones que necesitan unidades blindadas para sus ejecutivos o su operación.',
      'For organizations that need armored units for their executives or their operations.'
    ]
  }
];

const steps: { title: [string, string]; text: [string, string] }[] = [
  {
    title: ['Contacto', 'Contact'],
    text: ['Nos escribes y nos cuentas qué necesitas.', 'You write to us and tell us what you need.']
  },
  {
    title: ['Asesoría', 'Advice'],
    text: ['Analizamos tus necesidades de protección.', 'We analyze your protection needs.']
  },
  {
    title: ['Propuesta', 'Proposal'],
    text: ['Recibes una propuesta personalizada.', 'You receive a personalized proposal.']
  }
];

// Lo que conviene que el cliente cuente para armar su propuesta.
const tellUs: { icon: React.ElementType; text: [string, string] }[] = [
  { icon: Users, text: ['Si la unidad es para ti o para tu empresa.', 'Whether the unit is for you or for your company.'] },
  { icon: Car, text: ['Qué tipo de vehículo te interesa.', 'What type of vehicle you are interested in.'] },
  { icon: ShieldCheck, text: ['Qué nivel de protección buscas.', 'What protection level you are looking for.'] },
  { icon: Route, text: ['Cómo y dónde usarás la unidad.', 'How and where you will use the unit.'] },
];

const Arrendamiento = () => {
  const { t } = usePrefs();
  const whatsapp = whatsappLink(
    t(
      'Hola, me interesa información sobre el arrendamiento de vehículos blindados.',
      'Hi, I would like information about leasing armored vehicles.'
    )
  );

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      <section className="pt-16 md:pt-20">
        <PageHeader
          title={t('Arrendamiento', 'Leasing')}
          image="/drive/escalade-lateral.jpg"
          imagePosition="center 60%"
          subtitle={t(
            'Contamos con servicio de arrendamiento de vehículos blindados, para particulares y empresas.',
            'We offer armored vehicle leasing, for individuals and companies.'
          )}
        />

        {/* Presentación */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
                <img
                  src="/drive/escalade-interior.jpg"
                  alt={t('Interior de una unidad blindada', 'Interior of an armored unit')}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="mb-8 h-px w-16 bg-white/40" />
                <h2 className="text-3xl brand-heading mb-6">
                  {t('Una propuesta a tu medida', 'A proposal made for you')}
                </h2>
                <p className="text-lg brand-text mb-10">
                  {t(
                    'Cada cliente tiene necesidades distintas. Contáctanos directamente y te haremos llegar una propuesta personalizada de arrendamiento.',
                    'Every client has different needs. Contact us directly and we will send you a personalized leasing proposal.'
                  )}
                </p>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="brand-button inline-block">
                  {t('Solicitar información sobre arrendamiento', 'Request leasing information')}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Para quién */}
        <div className="py-24 bg-brand-green-dark">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mb-8 h-px w-16 bg-white/40" />
            <h2 className="text-3xl brand-heading mb-12">{t('Para quién es', 'Who it is for')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {audiences.map((item) => (
                <div key={item.title[0]} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
                  <item.icon size={28} strokeWidth={1.25} className="text-white mb-6" />
                  <h3 className="text-xl brand-heading mb-3">{t(...item.title)}</h3>
                  <p className="brand-text leading-relaxed">{t(...item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cómo funciona y qué contarnos */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
              <div>
                <div className="mb-8 h-px w-16 bg-white/40" />
                <h2 className="text-3xl brand-heading mb-10">{t('Cómo funciona', 'How it works')}</h2>
                <ol className="space-y-8">
                  {steps.map((step, index) => (
                    <li key={step.title[0]} className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <span className="text-brand-green font-light tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="pt-1">
                        <h3 className="text-xl brand-heading mb-2">{t(...step.title)}</h3>
                        <p className="brand-text">{t(...step.text)}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
                <h3 className="text-xl brand-heading mb-2">
                  {t('Para preparar tu propuesta', 'To prepare your proposal')}
                </h3>
                <p className="brand-text mb-8">{t('Cuéntanos:', 'Tell us:')}</p>
                <ul className="mb-10 space-y-5">
                  {tellUs.map((item) => (
                    <li key={item.text[0]} className="flex items-start gap-4 text-white">
                      <item.icon size={20} strokeWidth={1.5} className="mt-0.5 flex-shrink-0 text-white/70" aria-hidden="true" />
                      {t(...item.text)}
                    </li>
                  ))}
                </ul>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="brand-button inline-block">
                  {t('Escribir por WhatsApp', 'Message us on WhatsApp')}
                </a>
              </div>
            </div>
          </div>
        </div>

        <ConoceMas items={['niveles', 'seminuevos', 'garantias']} />

        <PageCta
          title={t('Arrienda tu unidad blindada', 'Lease your armored unit')}
          text={t(
            'Escríbenos y recibe una propuesta personalizada de acuerdo con tus necesidades.',
            'Write to us and receive a personalized proposal based on your needs.'
          )}
          button={t('Solicitar información', 'Request information')}
        />
      </section>

      <Footer />
    </div>
  );
};

export default Arrendamiento;
