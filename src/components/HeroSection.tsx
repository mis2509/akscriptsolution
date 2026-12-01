import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Building2, Clock, Code2, Layers, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const COMMITMENTS = [
  { metric: '6 Months', label: 'Free Support After Launch', icon: ShieldCheck },
  { metric: '24–48 hrs', label: 'Bug Fix Turnaround Window', icon: Clock },
  { metric: '100%', label: 'Client Source Code Ownership', icon: Code2 },
  { metric: 'In-House', label: 'Built Directly Without Outsourcing', icon: Building2 },
];

const HERO_SLIDES = [
  {
    src: '/src/assets/images/hero_software_studio_1796101788942.jpg',
    alt: 'Software engineer working on custom business analytics dashboards at AK Script Solution studio',
    title: 'Custom Business Software Studio',
    subtitle: 'Websites, ERP Modules & Apps Script Automation',
  },
  {
    src: '/src/assets/images/pashupati_sales_dashboard_1796103144380.jpg',
    alt: 'Business sales performance dashboard displaying monthly revenue and order KPIs',
    title: 'Sales & Revenue Dashboards',
    subtitle: 'Live Order Booking, Dispatch & Target Tracking',
  },
  {
    src: '/src/assets/images/pashupati_md_gm_dashboard_1796103146363.jpg',
    alt: 'Executive MD and GM operational KPI summary dashboard on ultrawide monitor',
    title: 'MD & GM Executive Consoles',
    subtitle: 'Consolidated Plant & Financial Visibility',
  },
  {
    src: '/src/assets/images/pashupati_crm_system_1796103144883.jpg',
    alt: 'Corporate sales manager reviewing CRM pipeline and customer follow-ups',
    title: 'CRM & Sales Pipelines',
    subtitle: 'Structured Lead Follow-Ups & Account History',
  },
  {
    src: '/src/assets/images/pashupati_gate_pass_1796103147145.jpg',
    alt: 'Factory security gatehouse verifying outbound vehicle gate pass digitally',
    title: 'Gate Pass & Store Inventory',
    subtitle: 'Daily In & Out, Stock Ledgers & Gate Verification',
  },
  {
    src: '/src/assets/images/automation_architecture_1796101790289.jpg',
    alt: 'Operations laptop showing structured invoices and inventory workflow tracking',
    title: 'Invoice, Billing & FMS Workflows',
    subtitle: 'Automated Tax Billing & Stage Accountability',
  },
];

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-white"
    >
      {/* Modern Architectural Mesh & Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-100/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-700 mb-4">
                <Layers className="w-4 h-4 shrink-0" />
                <span>Custom Software Studio · Business Automation &amp; Web Engineering</span>
              </div>

              <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold tracking-tight text-slate-950 leading-[1.07] text-balance">
                Software Built Around How Your Business Actually Runs.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                AK Script Solution develops custom websites, inventory systems, invoicing tools,
                executive dashboards, CRM pipelines, and Google Apps Script automations—built
                in-house with clear scope before a single line of code is written.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/90 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Request Project Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#clients"
                className="inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-slate-800 hover:text-blue-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
              >
                <span>See Client Systems</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Animated Media Showcase (cycles automatically every 2 seconds) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative h-80 sm:h-[400px] lg:h-full min-h-[370px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-lg"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.src}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  {!failedSlides[activeSlideIndex] ? (
                    <img
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [activeSlideIndex]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                      <Code2 className="w-10 h-10 mb-3 text-blue-400" />
                      <p className="text-sm font-semibold">{currentSlide.title}</p>
                      <p className="text-xs text-slate-300 mt-1">{currentSlide.subtitle}</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Modern Frosted Overlay Footer with Interactive Slide Progress Controls */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/75 to-transparent p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-blue-300">
                      {currentSlide.subtitle}
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white truncate mt-0.5">
                      {currentSlide.title}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-300 tabular-nums shrink-0">
                    0{activeSlideIndex + 1} / 0{HERO_SLIDES.length}
                  </span>
                </div>

                {/* Clickable Segmented Progress Bars */}
                <div
                  role="tablist"
                  aria-label="Hero showcase slides"
                  className="mt-4 grid grid-cols-6 gap-1.5"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show ${slide.title}`}
                        onClick={() => setActiveSlideIndex(idx)}
                        className="py-1.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                      >
                        <span
                          className={`block h-1 w-full rounded-full transition-all duration-200 ${
                            isActive
                              ? 'bg-blue-500'
                              : 'bg-white/30 group-hover:bg-white/60'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Operational Guarantee Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl bg-white shadow-xs divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden"
        >
          {COMMITMENTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-5 sm:p-6 flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors duration-150"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 tabular-nums">
                    {item.metric}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm text-slate-600">{item.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
