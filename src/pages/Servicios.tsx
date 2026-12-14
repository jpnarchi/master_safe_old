import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { usePrefs } from '../lib/prefs';
import { Shield, Car, Wrench, Lock, ArrowRight, Check, CalendarClock, BadgeCheck } from 'lucide-react';
import { whatsappLink } from '../lib/contact';
import ConoceMas from '../components/ConoceMas';
// Sección de postventa (punto 5 de AST-11). Contenido de Bruno (2-dic).
import { aftersales } from '../data/postventa';

const Servicios = () => {
  const { t } = usePrefs();

  const features: { icon: React.ElementType; title: [string, string]; text: [string, string] }[] = [
    {
      icon: Shield,
      title: ['PROTECCIÓN INTEGRAL', 'COMPREHENSIVE PROTECTION'],
      text: [
        'Sistema completo de blindaje que cubre todos los puntos críticos del vehículo.',
        'A complete armoring system that covers every critical point of the vehicle.'
      ]
    },
    {
      icon: Car,
      title: ['DISEÑO ORIGINAL', 'ORIGINAL DESIGN'],
      text: [
        'Mantenemos la estética y funcionalidad original de tu vehículo.',
        'We preserve your vehicle’s original look and functionality.'
      ]
    },
    {
      icon: Wrench,
      title: ['MANTENIMIENTO', 'MAINTENANCE'],
      text: [
        'Servicio técnico especializado para mantener el blindaje en óptimas condiciones.',
        'Specialized technical service to keep the armoring in optimal condition.'
      ]
    },
    {
      icon: Lock,
      title: ['CERTIFICACIÓN', 'CERTIFICATION'],
      text: [
        'Materiales y procesos certificados bajo estándares internacionales.',
        'Materials and processes certified under international standards.'
      ]
    }
  ];

  const technology: { title: [string, string]; text: [string, string] }[] = [
    {
      title: ['CORTE CNC', 'CNC CUTTING'],
      text: [
        'Precisión milimétrica en el corte y ajuste de cada pieza de blindaje.',
        'Millimeter precision in cutting and fitting every piece of armor.'
      ]
    },
    {
      title: ['MATERIALES PREMIUM', 'PREMIUM MATERIALS'],
      text: [
        'Utilizamos solo los mejores materiales certificados internacionalmente.',
        'We use only the best internationally certified materials.'
      ]
    },
    {
      title: ['INSTALACIÓN EXPERTA', 'EXPERT INSTALLATION'],
      text: [
        'Técnicos certificados con años de experiencia en blindaje vehicular.',
        'Certified technicians with years of experience in vehicle armoring.'
      ]
    }
  ];

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20">
        <div className="on-photo relative h-[90vh] min-h-[480px] max-h-[860px] overflow-hidden bg-brand-green-dark">
          {/* Foto del taller (Drive), con el mismo degradado que las demás páginas. */}
          <img
            src="/drive/cayenne-coupe-trasera.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark via-brand-green-dark/80 to-brand-green-dark/30" />
          <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center">
            <div className="max-w-3xl">
              <h1 className="text-5xl sm:text-6xl md:text-8xl text-white font-light mb-6 tracking-tight">
                {t('SERVICIOS', 'SERVICES')}
              </h1>
              <div className="h-1 w-32 bg-white mb-8" />
              <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide max-w-2xl">
                {t(
                  'Tu seguridad es nuestra prioridad. Ofrecemos soluciones de blindaje y protección vehicular de clase mundial.',
                  'Your safety is our priority. We offer world-class armoring and vehicle protection solutions.'
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Main Services Section */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
              {/* Blindaje Transparente */}
              <div className="on-photo group relative overflow-hidden rounded-2xl">
                <img
                  src="/drive/tahoe-interior-tablero.jpg"
                  alt={t('Blindaje Transparente', 'Transparent Armor')}
                  className="w-full h-[600px] object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl text-white font-light tracking-wider mb-4">
                    {t('BLINDAJE TRANSPARENTE', 'TRANSPARENT ARMOR')}
                  </h3>
                  <p className="text-white/90 mb-6">
                    {t(
                      'Cristales Blindados ultraligeros PG Products SUPER SLIM de 18mm con certificación internacional. Máxima protección sin comprometer la visibilidad.',
                      'Ultralight 18 mm PG Products SUPER SLIM armored glass with international certification. Maximum protection without compromising visibility.'
                    )}
                  </p>
                  <a href="#contacto" className="inline-flex items-center text-white hover:text-white/70 transition-colors">
                    <span className="mr-2">{t('Más información', 'More information')}</span>
                    <ArrowRight size={20} />
                  </a>
                </div>
              </div>

              {/* Blindaje Opaco */}
              <div className="on-photo group relative overflow-hidden rounded-2xl">
                <img
                  src="/drive/cayenne-puerta.jpg"
                  alt={t('Blindaje Opaco', 'Opaque Armor')}
                  className="w-full h-[600px] object-cover transform transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl text-white font-light tracking-wider mb-4">
                    {t('BLINDAJE OPACO', 'OPAQUE ARMOR')}
                  </h3>
                  <p className="text-white/90 mb-6">
                    {t(
                      'Combinación de MANTAS DE ARAMIDA TWARON y Placas de Acero Balístico SSAB. Protección superior con mínimo impacto en el rendimiento.',
                      'A combination of TWARON ARAMID BLANKETS and SSAB Ballistic Steel Plates. Superior protection with minimal impact on performance.'
                    )}
                  </p>
                  <a href="#contacto" className="inline-flex items-center text-white hover:text-white/70 transition-colors">
                    <span className="mr-2">{t('Más información', 'More information')}</span>
                    <ArrowRight size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            {/* 4 columnas solo desde 1280 px: antes, con la ventana a media
                pantalla, "MANTENIMIENTO" y "CERTIFICACIÓN" se salían de su tarjeta. */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {features.map((item) => (
                <div key={item.title[0]} className="bg-brand-green-mid p-8 rounded-xl">
                  <item.icon className="text-white w-12 h-12 mb-6" />
                  <h4 className="text-xl xl:text-lg 2xl:text-xl brand-heading mb-4">{t(...item.title)}</h4>
                  <p className="brand-text">{t(...item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Showcase */}
        <div className="bg-brand-green-dark py-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl brand-heading mb-8">{t('TECNOLOGÍA AVANZADA', 'ADVANCED TECHNOLOGY')}</h2>
                <div className="space-y-6">
                  {technology.map((item, index) => (
                    <div key={item.title[0]} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                        <span className="text-brand-green font-light">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <div>
                        <h3 className="text-xl brand-heading mb-2">{t(...item.title)}</h3>
                        <p className="brand-text">{t(...item.text)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <img
                  src="/IMG_2383.JPG"
                  alt={t('Tecnología avanzada', 'Advanced technology')}
                  className="w-full rounded-2xl shadow-xl"
                />
                {/* Sellos de certificación. NIJ y VPAM los pidió Bruno el 2-dic.
                    En celular van debajo de la foto; desde sm, encima de su esquina. */}
                <div className="mt-4 flex flex-wrap gap-3 sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:justify-end">
                  {['NIJ', 'VPAM', 'NIJ III-A'].map((cert) => (
                    <div key={cert} className="bg-white px-4 py-3 sm:p-5 rounded-xl shadow-lg">
                      <p className="text-xs brand-heading !text-brand-green">{t('CERTIFICACIÓN', 'CERTIFICATION')}</p>
                      <p className="text-xl sm:text-2xl font-light text-brand-green whitespace-nowrap">{cert}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Servicio postventa (punto 5 de AST-11) */}
        <div className="bg-brand-green py-24">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center mb-16">
            <div className="lg:col-span-2">
              <div className="mb-8 h-px w-16 bg-white/40" />
              <h2 className="text-3xl brand-heading mb-6">{t('Servicio postventa', 'After-sales service')}</h2>
              <p className="text-lg brand-subheading">
                {t(
                  'En Master Safe, nuestro compromiso con el cliente continúa después de la entrega de su vehículo. Contamos con un servicio postventa especializado, enfocado en conservar la calidad, funcionalidad, seguridad y comodidad de cada unidad blindada.',
                  'At Master Safe, our commitment to the client continues after the vehicle is delivered. We offer a specialized after-sales service focused on preserving the quality, functionality, safety and comfort of every armored unit.'
                )}
              </p>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10">
              <img
                src="/drive/tahoe-tablero-vista-trasera.jpg"
                alt={t('Interior de una unidad blindada', 'Interior of an armored unit')}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-2">
                <h3 className="mb-6 text-xs uppercase tracking-[0.2em] text-white/60">
                  {t('Nuestro servicio contempla', 'Our service includes')}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-white/10">
                  {aftersales.map((item) => (
                    <li key={item[0]} className="flex items-start gap-3 border-b border-white/10 py-4 brand-text">
                      <Check size={18} strokeWidth={1.5} className="mt-1 flex-shrink-0 text-white" />
                      {t(...item)}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
                <div className="bg-brand-green-dark p-8">
                  <CalendarClock size={28} strokeWidth={1.25} className="text-white mb-6" />
                  <p className="text-white mb-2">
                    <span className="text-5xl font-light leading-none tabular-nums">6</span>
                    <span className="ml-2 text-lg font-light">{t('meses', 'months')}</span>
                  </p>
                  <p className="brand-text text-sm leading-relaxed">
                    {t(
                      'Recomendamos realizar un servicio de revisión del blindaje cada 6 meses.',
                      'We recommend an armoring inspection service every 6 months.'
                    )}
                  </p>
                </div>
                <div className="bg-brand-green-dark p-8">
                  <BadgeCheck size={28} strokeWidth={1.25} className="text-white mb-6" />
                  <p className="text-white mb-2">
                    <span className="text-5xl font-light leading-none tabular-nums">3</span>
                    <span className="ml-2 text-lg font-light">{t('años sin costo', 'years at no cost')}</span>
                  </p>
                  <p className="brand-text text-sm leading-relaxed">
                    {t(
                      'Durante los primeros 3 años de garantía, los servicios de mantenimiento del blindaje se realizan sin costo. Una vez concluido este periodo, el cliente podrá continuar realizando sus servicios directamente con Master Safe.',
                      'During the first 3 years of warranty, armoring maintenance services are carried out at no cost. After this period, clients can continue to have their services done directly with Master Safe.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-12 brand-text">
              {t(
                'Las citas y solicitudes de atención pueden realizarse mediante WhatsApp o correo electrónico.',
                'Appointments and service requests can be made by WhatsApp or email.'
              )}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={whatsappLink(t('Hola, quiero agendar un servicio postventa para mi vehículo blindado.', 'Hi, I would like to schedule an after-sales service for my armored vehicle.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-button inline-block"
              >
                {t('Agendar por WhatsApp', 'Book via WhatsApp')}
              </a>
              <a href="#garantias" className="brand-button inline-block">
                {t('Ver garantías', 'View warranty')}
              </a>
            </div>
          </div>
        </div>

        <ConoceMas items={['niveles', 'seminuevos', 'garantias']} />

        {/* CTA Section */}
        <div className="on-photo relative py-24 overflow-hidden">
          <img
            src="/drive/tahoe-lateral-2.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-green/90 via-brand-green/75 to-brand-green/65" />
          <div className="relative container mx-auto px-4 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl text-white font-light tracking-wider mb-8">
              {t('PROTEGE LO QUE MÁS IMPORTA', 'PROTECT WHAT MATTERS MOST')}
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              {t(
                'Descubre cómo podemos ayudarte a mantener seguros a ti y a tus seres queridos',
                'Discover how we can help keep you and your loved ones safe'
              )}
            </p>
            <a
              href="#contacto"
              className="inline-block px-12 py-4 bg-white text-brand-green hover:bg-brand-green hover:text-white transition-colors duration-300 text-lg tracking-wider uppercase font-light"
            >
              {t('Solicitar Información', 'Request Information')}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Servicios;
