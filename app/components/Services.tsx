'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  Building2,
  Droplets,
  Layers,
  Paintbrush,
  type LucideIcon,
} from 'lucide-react';

type Service = {
  icon: LucideIcon;
  headline: string;
  beschreibung: string;
  preis: string;
};

const services: Service[] = [
  {
    icon: Paintbrush,
    headline: 'Innenanstrich',
    beschreibung: 'Wände, Decken, Türen — auch in bewohnten Räumen.',
    preis: 'ab 8 €/m²',
  },
  {
    icon: Layers,
    headline: 'Tapezieren',
    beschreibung: 'Vlies, Raufaser, Designtapeten — inkl. Untergrundvorbereitung.',
    preis: 'ab 15 €/m²',
  },
  {
    icon: Droplets,
    headline: 'Schimmelsanierung',
    beschreibung: 'Diagnose, Entfernung, vorbeugender Schutzanstrich.',
    preis: 'ab 25 €/m²',
  },
  {
    icon: Building2,
    headline: 'Fassade',
    beschreibung: 'Außenanstrich, Renovierung, optional mit Wärmedämmung.',
    preis: 'auf Anfrage',
  },
];

export default function Services() {
  const reduce = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const headlineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const sublineVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2, ease: 'easeOut' },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="leistungen"
      aria-label="Leistungen"
      className="relative w-full bg-white py-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 lg:mb-14"
        >
          <motion.h2
            variants={headlineVariants}
            className="text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl lg:text-5xl"
          >
            Leistungen
          </motion.h2>
          <motion.p
            variants={sublineVariants}
            className="mt-3 text-base text-stone-600 sm:text-lg"
          >
            Vier Bereiche, ein Anspruch — Berliner Handwerk seit 15 Jahren
          </motion.p>
        </motion.header>

        <motion.ul
          role="list"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.li
                key={service.headline}
                variants={cardVariants}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: -4,
                        boxShadow:
                          '0 20px 40px -12px rgba(15, 23, 42, 0.18)',
                        transition: { type: 'spring', stiffness: 320, damping: 22 },
                      }
                }
                whileTap={reduce ? undefined : { scale: 0.98 }}
                className="group relative flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
              >
                <motion.div
                  aria-hidden="true"
                  whileHover={
                    reduce ? undefined : { backgroundColor: 'rgba(30, 27, 75, 0.12)' }
                  }
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-950/[0.06] text-indigo-950 transition-colors duration-300 group-hover:bg-indigo-950/[0.12]"
                >
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </motion.div>

                <h3 className="text-xl font-semibold leading-snug text-indigo-950 sm:text-2xl">
                  {service.headline}
                </h3>

                <p className="mt-2 min-h-[3rem] text-base leading-relaxed text-stone-600">
                  {service.beschreibung}
                </p>

                <div className="mt-6 flex items-center">
                  <span className="inline-flex items-center rounded-full bg-orange-600/[0.08] px-3 py-1 text-sm font-semibold text-orange-700">
                    {service.preis}
                  </span>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
