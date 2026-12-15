import { DoorOpen, Frame, LifeBuoy, Layers, Fan, BrickWall } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Zonas que protege el blindaje: "Características de seguridad" de la portada.
// Textos en español: los originales del sitio, sin cambios (erratas incluidas,
// a propósito: "balistico", "contra chapas", "Y STEEL GLASS").

export interface Zone {
  id: string;
  icon: LucideIcon;
  title: [string, string];
  description: [string, string];
}

export const zones: Zone[] = [
  {
    id: 'puertas',
    icon: DoorOpen,
    title: ['Puertas', 'Doors'],
    description: [
      'Protegidas con secciones contra impactos de 45° y 90° a base de aramida de 13 capas y acero balístico en contra chapas.',
      'Protected with sections against 45° and 90° impacts, built from 13-layer aramid and ballistic steel in the strike plates.'
    ]
  },
  {
    id: 'postes',
    icon: Frame,
    title: ['Postes', 'Pillars'],
    description: [
      'Reforzados con placas de acero las cuales se colocan a medida de cada vehículo, permitiendo su adaptabilidad y que el vehículo conserve originalidad.',
      'Reinforced with steel plates made to measure for each vehicle, so they adapt to it and the vehicle keeps its original character.'
    ]
  },
  {
    id: 'runflats',
    icon: LifeBuoy,
    title: ['Run flats', 'Run flats'],
    description: [
      'Un neumático Run Flat es un neumático reforzado que permite seguir rodando durante una cierta distancia (80 km) y a una cierta velocidad (80 km/h).',
      'A Run Flat is a reinforced tire that lets you keep driving for a certain distance (80 km) at a certain speed (80 km/h).'
    ]
  },
  {
    id: 'cristales',
    icon: Layers,
    title: ['Cristales', 'Glass'],
    description: [
      'Utilizamos el mejor cristal blindado a nivel mundial, PG PRODUCTS con su tecnología SUPER SLIM, GLASS GUARD Y STEEL GLASS.',
      'We use the best armored glass in the world, PG PRODUCTS, with its SUPER SLIM, GLASS GUARD and STEEL GLASS technology.'
    ]
  },
  {
    id: 'radiador',
    icon: Fan,
    title: ['Radiador', 'Radiator'],
    description: [
      'Placa de acero balistico que permite recibir impactos y no comprometer el radiador.',
      'A ballistic steel plate that takes impacts without compromising the radiator.'
    ]
  },
  {
    id: 'pared',
    icon: BrickWall,
    title: ['Pared fuego', 'Firewall'],
    description: [
      'Separa el motor de la cabina, se protege uniendo placas de acero balístico.',
      'It separates the engine from the cabin and is protected by joined ballistic steel plates.'
    ]
  },
];
