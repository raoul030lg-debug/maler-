'use client';

import { useMemo, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import {
  Building2,
  Droplets,
  Layers,
  MessageCircle,
  Paintbrush,
  type LucideIcon,
} from 'lucide-react';

type ServiceId = 'innenanstrich' | 'tapezieren' | 'schimmel' | 'fassade';

type ServiceOption = {
  id: ServiceId;
  label: string;
  icon: LucideIcon;
};

const serviceOptions: ServiceOption[] = [
  { id: 'innenanstrich', label: 'Innenanstrich', icon: Paintbrush },
  { id: 'tapezieren', label: 'Tapezieren', icon: Layers },
  { id: 'schimmel', label: 'Schimmelsanierung', icon: Droplets },
  { id: 'fassade', label: 'Fassade', icon: Building2 },
];

const prices: Record<ServiceId, { min: number; max: number }> = {
  innenanstrich: { min: 8, max: 15 },
  tapezieren: { min: 15, max: 25 },
  schimmel: { min: 25, max: 40 },
  fassade: { min: 30, max: 60 },
};

const SCHIMMEL_DIAGNOSE = 80;
const QM_MIN = 10;
const QM_MAX = 200;
const WA_NUMBER = '4915012345678';

const numberFormatter = new Intl.NumberFormat('de-DE');
function formatEur(value: number) {
  return `${numberFormatter.format(Math.round(value))} €`;
}

function calculatePrice(qm: number, active: Set<ServiceId>) {
  if (active.size === 0) return null;
  let min = 0;
  let max = 0;
  active.forEach((id) => {
    const p = prices[id];
    min += qm * p.min;
    max += qm * p.max;
    if (id === 'schimmel') {
      min += SCHIMMEL_DIAGNOSE;
      max += SCHIMMEL_DIAGNOSE;
    }
  });
  return { min, max };
}

export default function Calculator() {
  const reduce = useReducedMotion();
  const [qm, setQm] = useState(50);
  const [active, setActive] = useState<Set<ServiceId>>(new Set());

  function toggle(id: ServiceId) {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const price = useMemo(() => calculatePrice(qm, active), [qm, active]);
  const trackFillPct = ((qm - QM_MIN) / (QM_MAX - QM_MIN)) * 100;

  const waHref = useMemo(() => {
    if (!price) return undefined;
    const labels = serviceOptions
      .filter((s) => active.has(s.id))
      .map((s) => s.label)
      .join(', ');
    const text = `Hallo, ich interessiere mich für ${labels} auf ${qm} m². Der Online-Rechner zeigt eine Spanne von ${formatEur(price.min)} – ${formatEur(price.max)}. Können Sie mir einen Festpreis nach Vor-Ort-Termin machen?`;
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  }, [price, active, qm]);

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: reduce
        ? { duration: 0 }
        : { type: 'spring', stiffness: 140, damping: 20 },
    },
  };

  const priceKey = price ? `${price.min}-${price.max}` : 'empty';

  return (
    <section
      id="kostenrechner"
      aria-label="Kostenrechner"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 text-center lg:mb-14"
        >
          <motion.h2
            variants={headerVariants}
            className="text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl lg:text-5xl"
          >
            Was kostet Ihre Wand?
          </motion.h2>
          <motion.p
            variants={headerVariants}
            className="mx-auto mt-3 max-w-2xl text-base text-stone-600 sm:text-lg"
          >
            Erste Orientierung in 30 Sekunden — verbindlicher Preis nach Vor-Ort-Termin
          </motion.p>
        </motion.header>

        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-stone-900/5 sm:p-10 md:p-12"
        >
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-wider text-stone-500">
              1. Leistung wählen
            </legend>
            <p className="sr-only">Mehrfachauswahl möglich.</p>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {serviceOptions.map((opt) => {
                const Icon = opt.icon;
                const isActive = active.has(opt.id);
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    onClick={() => toggle(opt.id)}
                    aria-pressed={isActive}
                    whileTap={reduce ? undefined : { scale: 0.95 }}
                    className={`flex min-h-14 flex-col items-center justify-center gap-2 rounded-2xl px-3 py-4 text-sm font-semibold transition-all duration-200 sm:flex-row sm:gap-2.5 sm:text-base ${
                      isActive
                        ? 'bg-indigo-950 text-white shadow-lg shadow-indigo-950/20 ring-2 ring-indigo-950/30'
                        : 'border border-stone-200 bg-white text-stone-700 hover:border-indigo-950 hover:text-indigo-950'
                    }`}
                  >
                    <Icon
                      className="h-5 w-5 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-center leading-tight">{opt.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          <hr className="my-8 border-stone-200 sm:my-10" />

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="qm-slider"
                className="text-sm font-semibold uppercase tracking-wider text-stone-500"
              >
                2. Fläche
              </label>
              <span className="text-3xl font-bold tabular-nums text-indigo-950 sm:text-4xl">
                {qm} m²
              </span>
            </div>

            <input
              id="qm-slider"
              type="range"
              min={QM_MIN}
              max={QM_MAX}
              step={1}
              value={qm}
              onChange={(e) => setQm(Number(e.target.value))}
              aria-valuemin={QM_MIN}
              aria-valuemax={QM_MAX}
              aria-valuenow={qm}
              aria-label="Fläche in Quadratmeter"
              className="calc-range mt-5 w-full"
              style={{ '--fill': `${trackFillPct}%` } as React.CSSProperties}
            />

            <div className="mt-2 flex justify-between text-xs font-medium text-stone-500">
              <span>{QM_MIN} m²</span>
              <span>{QM_MAX} m²</span>
            </div>
          </div>

          <hr className="my-8 border-stone-200 sm:my-10" />

          <div className="rounded-2xl bg-gradient-to-br from-stone-50 to-white p-6 ring-1 ring-stone-900/5 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">
              Preisspanne (geschätzt)
            </p>

            <div className="mt-3 min-h-[3.5rem] sm:min-h-[4.5rem]">
              <AnimatePresence mode="wait">
                {price ? (
                  <motion.p
                    key={priceKey}
                    initial={
                      reduce ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.25, ease: 'easeOut' }
                    }
                    className="text-3xl font-bold tabular-nums leading-tight text-indigo-950 sm:text-4xl lg:text-5xl"
                  >
                    {formatEur(price.min)} <span className="text-stone-400">–</span>{' '}
                    {formatEur(price.max)}
                  </motion.p>
                ) : (
                  <motion.p
                    key="empty"
                    initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.2 }}
                    className="text-lg font-medium text-stone-500 sm:text-xl"
                  >
                    Bitte Leistung auswählen
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <p className="mt-2 text-sm text-stone-500">
              Endpreis nach kostenlosem Vor-Ort-Termin
            </p>

            <motion.a
              href={waHref ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!price}
              tabIndex={price ? 0 : -1}
              onClick={(e) => {
                if (!price) e.preventDefault();
              }}
              whileHover={
                reduce || !price
                  ? undefined
                  : { scale: 1.015, transition: { type: 'spring', stiffness: 320, damping: 22 } }
              }
              whileTap={reduce || !price ? undefined : { scale: 0.97 }}
              className={`mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full px-8 text-base font-semibold shadow-lg transition-colors sm:text-lg ${
                price
                  ? 'bg-green-600 text-white shadow-green-600/20 hover:bg-green-700'
                  : 'cursor-not-allowed bg-stone-200 text-stone-400 shadow-none'
              }`}
            >
              <MessageCircle
                className="h-5 w-5"
                strokeWidth={2}
                aria-hidden="true"
              />
              Per WhatsApp Festpreis anfragen
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
