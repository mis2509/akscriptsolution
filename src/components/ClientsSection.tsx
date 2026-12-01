import { useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  Building2,
  Check,
  DoorOpen,
  Globe,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PASHUPATI_MODULES } from '../data/studioData';

const MODULE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'sales-dashboard': BarChart3,
  'store-inventory': Boxes,
  'crm-system': Users,
  'daily-in-out': ArrowLeftRight,
  'md-gm-dashboard': ShieldCheck,
  'gate-pass-dashboard': DoorOpen,
  'invoice-billing': Receipt,
  'sales-monthly-yearly': TrendingUp,
};

export function ClientsSection() {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(PASHUPATI_MODULES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [goodwillImgError, setGoodwillImgError] = useState(false);

  const activeModule =
    PASHUPATI_MODULES.find((mod) => mod.id === selectedModuleId) ?? PASHUPATI_MODULES[0];
  const ActiveIcon = MODULE_ICONS[activeModule.id] ?? BarChart3;

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="clients" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold text-blue-700 mb-2">
            Our Clients · Proven Production Deployments
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Businesses That Run On Our Software.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Real industrial operations and customer-facing organizations powered daily by software
            built at AK Script Solution.
          </p>
        </motion.div>

        {/* Client 01: Pashupati Metallics */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="border border-slate-200 rounded-2xl overflow-hidden bg-neutral-50 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Dynamic Module Image Visual (switches automatically when clicking any of the 8 buttons) */}
            <div className="lg:col-span-5 relative min-h-[300px] bg-slate-900 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModule.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  {!failedImages[activeModule.id] ? (
                    <img
                      src={activeModule.imageSrc}
                      alt={activeModule.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeModule.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-slate-800 text-white">
                      <ActiveIcon className="w-10 h-10 mb-3 text-blue-400" />
                      <p className="text-base font-bold text-center">{activeModule.name}</p>
                      <p className="text-xs text-slate-300 mt-1">Pashupati Metallics</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-6 text-white">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Client 01 · Pashupati Metallics</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
                  {activeModule.name}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">{activeModule.area}</p>
              </div>
            </div>

            {/* Interactive 8-System Selector */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <h4 className="text-base font-bold text-slate-950">
                      8 Deployed Operational Systems
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Click any system button to switch its related preview image and details
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                    08 Modules Live
                  </span>
                </div>

                {/* Module Selector Grid */}
                <div
                  role="tablist"
                  aria-label="Pashupati Metallics software modules"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5"
                >
                  {PASHUPATI_MODULES.map((mod, idx) => {
                    const isSelected = mod.id === activeModule.id;
                    const ModIcon = MODULE_ICONS[mod.id] ?? BarChart3;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedModuleId(mod.id)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 flex items-center justify-between gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                          isSelected
                            ? 'bg-slate-950 text-white border-slate-950 shadow-xs'
                            : 'bg-neutral-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-950'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          <ModIcon
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-blue-400' : 'text-blue-700'
                            }`}
                          />
                          <span className="truncate">{mod.name}</span>
                        </span>
                        <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Active Module Detail Surface */}
              <div className="mt-6 pt-6 border-t border-slate-200 min-h-[144px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center">
                          <ActiveIcon className="w-4 h-4" />
                        </div>
                        <h5 className="text-lg font-bold text-slate-950">{activeModule.name}</h5>
                      </div>
                      <span className="text-xs font-semibold text-blue-700">
                        {activeModule.area}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {activeModule.purpose}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeModule.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                        >
                          <Check className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Client 02: GOODWILL VTC with Attached Website Screenshot Inside Studio Desktop Monitor */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between order-2 lg:order-1">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <Globe className="w-3.5 h-3.5" />
                      <span>Client 02 · Corporate Web Presence</span>
                    </div>
                    <h3 className="text-2xl font-bold tracking-tight text-slate-950 mt-1">
                      GOODWILL VTC
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Developed Website</span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  Designed and developed a clean, fast-loading official website for Goodwill
                  Vocational Training Center (GOODWILL VTC) featuring diploma course programs,
                  eligibility clarity, and direct admission inquiry flows.
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-slate-500">Deliverable</div>
                  <div className="mt-1 text-sm font-semibold text-slate-950">Developed Website</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Engineering</div>
                  <div className="mt-1 text-sm font-semibold text-slate-950">
                    Mobile-First Architecture
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Ownership</div>
                  <div className="mt-1 text-sm font-semibold text-slate-950">
                    100% Client-Owned Code
                  </div>
                </div>
              </div>
            </div>

            {/* Studio Monitor Display Framing the Attached Goodwill VTC Website Image */}
            <div className="lg:col-span-6 relative min-h-[280px] bg-gradient-to-br from-slate-100 via-neutral-100 to-slate-200 p-6 sm:p-8 flex flex-col items-center justify-center order-1 lg:order-2 border-b lg:border-b-0 lg:border-l border-slate-200">
              <div className="w-full max-w-[520px] flex flex-col items-center">
                {/* Monitor Bezel */}
                <div className="w-full rounded-xl bg-slate-900 p-2 sm:p-2.5 shadow-xl ring-1 ring-slate-800">
                  <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden bg-slate-950">
                    {!goodwillImgError ? (
                      <img
                        src="/assets/aistudio/image_6f3eb9cf.png"
                        alt="Goodwill VTC live website displayed inside desktop monitor"
                        referrerPolicy="no-referrer"
                        onError={() => setGoodwillImgError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-900 text-white">
                        <Globe className="w-8 h-8 mb-2 text-blue-400" />
                        <p className="text-sm font-bold">Goodwill VTC Website</p>
                      </div>
                    )}
                  </div>
                </div>
                {/* Brushed Aluminum Monitor Neck & Base */}
                <div className="w-16 h-5 bg-gradient-to-b from-slate-400 to-slate-300 shadow-inner" />
                <div className="w-36 h-2 rounded-full bg-gradient-to-r from-slate-300 via-slate-200 to-slate-300 shadow-sm border border-slate-300" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
