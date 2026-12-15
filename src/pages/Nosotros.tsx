import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { usePrefs } from '../lib/prefs';
import ConoceMas from '../components/ConoceMas';

const Nosotros = () => {
  const { t } = usePrefs();

  return (
    <div className="bg-brand-green min-h-screen">
      <Navigation />

      <section className="pt-20">
        {/* Hero Section */}
        <div className="on-photo relative h-[60vh] min-h-[380px] max-h-[620px] overflow-hidden">
          <img
            src="/drive/cayenne-lateral-2.jpg"
            alt="Master Safe Armoring"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-green-dark/30" />
        </div>

        {/* Craftsmanship Section */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <video
                  src="/equipo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-2xl lg:text-3xl brand-heading mb-8">
                  {t('INGENIERÍA Y PRECISIÓN', 'ENGINEERING AND PRECISION')}
                </h2>
                {/* Texto de Bruno (2-dic). */}
                <p className="text-lg brand-text mb-8">
                  {t(
                    'En Master Safe desarrollamos diseños de blindaje adaptados a la marca, modelo, año y versión de cada vehículo. Combinamos ingeniería propia, materiales seleccionados según el nivel de protección y una instalación que cuida la estética, los acabados y la funcionalidad original de tu automóvil.',
                    'At Master Safe we develop armoring designs adapted to the make, model, year and version of each vehicle. We combine our own engineering, materials selected according to the protection level, and an installation that preserves your car’s original look, finishes and functionality.'
                  )}
                </p>
                <p className="text-lg brand-text">
                  {t(
                    'Desde la preparación de los componentes hasta los ajustes finales, nuestro equipo supervisa el trabajo por etapas. Revisamos ensambles, cristales y sistemas con un mismo compromiso: integrar la protección con precisión y cuidar cada detalle del vehículo que nos confías.',
                    'From preparing the components to the final adjustments, our team supervises the work in stages. We check assemblies, glass and systems with the same commitment: to integrate protection with precision and take care of every detail of the vehicle you entrust to us.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Classic Car Section */}
        <div className="py-24 bg-brand-green-dark">
          <div className="container mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl brand-heading mb-6">{t('EXPERIENCIA Y TRADICIÓN', 'EXPERIENCE AND TRADITION')}</h2>
              <p className="text-xl brand-text max-w-3xl mx-auto">
                {t(
                  'Desde vehículos clásicos hasta los modelos más modernos, nuestra experiencia nos permite ofrecer soluciones de blindaje que preservan la esencia y el rendimiento de cada automóvil.',
                  'From classic vehicles to the most modern models, our experience lets us offer armoring solutions that preserve the essence and performance of every car.'
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <img
                src="/drive/cayenne-frente.jpg"
                alt={t('Porsche Cayenne blindada', 'Armored Porsche Cayenne')}
                className="w-full h-[500px] object-cover rounded-lg shadow-lg"
              />
              <img
                src="/drive/tahoe-frente.jpg"
                alt={t('Chevrolet Tahoe blindada', 'Armored Chevrolet Tahoe')}
                className="w-full h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Experiencia y compromiso (texto de Bruno, 2-dic; antes "Proceso de instalación") */}
        <div className="py-24 bg-brand-green">
          <div className="container mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl brand-heading mb-8">
                  {t('EXPERIENCIA Y COMPROMISO', 'EXPERIENCE AND COMMITMENT')}
                </h2>
                <p className="text-lg brand-text">
                  {t(
                    'Somos una empresa mexicana especializada en blindaje automotriz. Desde 2017, hemos construido nuestra trayectoria con el trabajo de nuestro equipo y una atención cercana a cada cliente. Te acompañamos desde la elección del nivel de protección hasta el servicio postventa, con un compromiso que continúa después de la entrega de tu vehículo.',
                    'We are a Mexican company specializing in automotive armoring. Since 2017, we have built our track record through the work of our team and close attention to each client. We support you from choosing the protection level to after-sales service, with a commitment that continues after your vehicle is delivered.'
                  )}
                </p>
              </div>
              <div>
                <img
                  src="/drive/escalade-frente-34.jpg"
                  alt={t('Cadillac Escalade blindada', 'Armored Cadillac Escalade')}
                  className="w-full h-[600px] object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
        <ConoceMas items={['servicios', 'niveles', 'seminuevos']} />
      </section>

      <Footer />
    </div>
  );
};

export default Nosotros;
