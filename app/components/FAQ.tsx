'use client';

import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

type Faq = {
  id: number;
  question: string;
  answer: string;
};

const faqs: Faq[] = [
  {
    id: 1,
    question: 'Wie lange dauert das Streichen einer Wohnung?',
    answer:
      'Eine 3-Zimmer-Wohnung schaffen wir in 2-4 Tagen, je nach Untergrund und ob auch Decken oder Türen mit gestrichen werden sollen. Bei der Vor-Ort-Besichtigung sage ich Ihnen einen verbindlichen Zeitplan, der dann auch eingehalten wird.',
  },
  {
    id: 2,
    question: 'Was muss ich vorher vorbereiten?',
    answer:
      'Idealerweise rücken Sie größere Möbel von den Wänden weg — den Rest übernehmen wir. Komplette Abdeckung mit Folie und Vlies machen wir vor Beginn. Sie können während der Arbeiten in der Wohnung bleiben, wir arbeiten Raum für Raum.',
  },
  {
    id: 3,
    question: 'Sind meine Möbel und der Boden sicher?',
    answer:
      'Ja. Komplette Abdeckung von Boden und allen Möbeln gehört zu unserer Standard-Vorbereitung — vor Beginn, ohne Aufpreis. Bei wertvollen Stücken nutzen wir zusätzliche Schutzfolien. Wir verlassen Ihre Wohnung wie wir sie vorgefunden haben.',
  },
  {
    id: 4,
    question: 'Welche Garantie gibt es auf die Arbeit?',
    answer:
      'Bis zu 5 Jahre BGB-Gewährleistung schriftlich auf alle Arbeiten. Sollte etwas nicht halten oder sich ablösen, kommen wir vorbei und bessern kostenlos nach. Das ist nicht nur Versprechen, das ist Gesetz — wir machen es nur transparent.',
  },
  {
    id: 5,
    question: 'Wann muss ich bezahlen?',
    answer:
      'Erst nach Fertigstellung und gemeinsamer Abnahme. Sie zahlen also nur wenn Sie zufrieden sind. Bei größeren Projekten (über 5.000€) bitten wir um eine Anzahlung von 30% bei Auftragserteilung — das ist branchenüblich und gibt beiden Seiten Sicherheit.',
  },
  {
    id: 6,
    question: 'In welchen Bezirken arbeiten Sie?',
    answer:
      'Wir sind in ganz Berlin innerhalb des S-Bahn-Rings unterwegs — vor allem Kreuzberg, Neukölln, Mitte, Wedding und Friedrichshain. Außerhalb auf Anfrage, dann mit Anfahrtskostenvereinbarung. Brandenburg gerne ab 30km Anfahrt.',
  },
];

const WHATSAPP_HREF =
  'https://wa.me/4915000000000?text=Hallo%2C%20ich%20habe%20noch%20eine%20Frage.';

export default function FAQ() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<Set<number>>(new Set());

  function toggle(id: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: 'easeOut' },
    },
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.1,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="faq"
      aria-label="Häufige Fragen"
      className="relative w-full bg-stone-50 py-12 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="mb-10 lg:mb-14"
        >
          <motion.h2
            variants={headerVariants}
            className="text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl lg:text-5xl"
          >
            Häufige Fragen
          </motion.h2>
          <motion.p
            variants={headerVariants}
            className="mt-3 text-base text-stone-600 sm:text-lg"
          >
            Antworten auf die Fragen, die wir am häufigsten bekommen
          </motion.p>
        </motion.header>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-900/5"
        >
          {faqs.map((faq, index) => {
            const isOpen = open.has(faq.id);
            return (
              <motion.div
                key={faq.id}
                variants={itemVariants}
                className={index < faqs.length - 1 ? 'border-b border-stone-200' : ''}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                    id={`faq-trigger-${faq.id}`}
                    className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500/40 sm:px-7 sm:py-6"
                  >
                    <span className="text-base font-semibold text-indigo-950 sm:text-lg">
                      {faq.question}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 300, damping: 22 }
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-950/[0.06] text-indigo-950 transition-colors group-hover:bg-indigo-950/[0.12]"
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={
                        reduce ? { height: 'auto', opacity: 1 } : { height: 'auto', opacity: 1 }
                      }
                      exit={reduce ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : {
                              height: { duration: 0.3, ease: 'easeOut' },
                              opacity: { duration: 0.2, ease: 'easeOut' },
                            }
                      }
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pt-0 text-sm leading-relaxed text-stone-700 sm:px-7 sm:pb-7 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-sm text-stone-600 sm:text-base">
          Noch eine Frage offen?{' '}
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-950 underline underline-offset-4 transition-colors hover:text-orange-700"
          >
            Schreiben Sie uns auf WhatsApp →
          </a>
        </p>
      </div>
    </section>
  );
}
