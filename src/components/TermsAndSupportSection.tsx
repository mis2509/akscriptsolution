import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Clock,
  Code2,
  Copy,
  FileEdit,
  GitFork,
  HandCoins,
  Image as ImageIcon,
  Maximize2,
  MessageSquareLock,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ACCEPTED_PAYMENTS,
  SUPPORT_WORKFLOW,
  UPI_PAYMENT_INFO,
} from '../data/studioData';

const PAYMENT_STEPS = [
  {
    id: 'quote',
    title: 'Quote agreed',
    detail: 'Scope, price and timeline confirmed in writing.',
    icon: FileEdit,
    isFinal: false,
  },
  {
    id: 'advance',
    title: '30–50% advance',
    detail: 'Confirms your slot and starts development.',
    icon: HandCoins,
    isFinal: false,
  },
  {
    id: 'build',
    title: 'Build & review',
    detail: 'Progress updates and demos while we build.',
    icon: Code2,
    isFinal: false,
  },
  {
    id: 'balance',
    title: 'Balance on completion',
    detail: 'Paid once you approve the finished project.',
    icon: Check,
    isFinal: true,
  },
];

const SUPPORT_ICONS = [Clock, MessageSquareLock, ImageIcon];

export function TermsAndSupportSection() {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrImgError, setQrImgError] = useState(false);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_PAYMENT_INFO.upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(false);
    }
  };

  return (
    <section id="terms" className="py-16 lg:py-24 bg-neutral-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold text-blue-700 mb-2">
            Payment Terms &amp; Support Structure
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Simple Milestone Payments &amp; Direct Support.
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Transparent payment terms tied directly to agreed delivery milestones, backed by 6
            months of responsive post-launch support.
          </p>
        </motion.div>

        {/* Payment Terms Visual Milestone Timeline Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs"
        >
          <div
            aria-label="Payment split: 30 to 50 percent advance and balance on delivery"
            className="w-full h-11 rounded-lg overflow-hidden flex text-xs sm:text-sm font-semibold text-white"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="w-[38%] sm:w-[35%] bg-blue-700 flex items-center justify-center px-3 text-center whitespace-nowrap"
            >
              30–50% advance
            </motion.div>
            <div className="flex-1 bg-slate-950 flex items-center justify-center px-3 text-center whitespace-nowrap">
              Balance on delivery
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-slate-200 z-0"
            />

            {PAYMENT_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-xl border border-blue-200 bg-white shadow-xs flex items-center justify-center text-blue-700">
                    {step.isFinal ? (
                      <span className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center">
                        <Icon className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  <h3 className="mt-4 text-sm sm:text-base font-bold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-[220px]">
                    {step.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-dashed border-slate-200 flex items-center justify-center">
            <p className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-600 text-center">
              <GitFork className="w-4 h-4 text-blue-700 shrink-0" />
              <span>
                Large, ERP and CRM projects are built in phases, with a milestone payment per
                phase.
              </span>
            </p>
          </div>
        </motion.div>

        {/* Accepted Payment Methods (with Live QR Code & UPI ID) + How Support Works */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Accepted Payment Methods + QR Scan Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs"
          >
            <div>
              <p className="text-xs font-semibold text-blue-700 mb-2">Instant Digital Payment</p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                Accepted Payment Methods
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Scan the QR code below or pay directly via UPI ID for fast milestone settlement.
              </p>

              {/* Modern Split Payment Box: QR Code + UPI Details */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-neutral-50 p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* QR Code Card */}
                <div className="sm:col-span-5 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="group relative w-full max-w-[180px] aspect-square rounded-xl overflow-hidden border border-slate-200 bg-white p-2 shadow-xs hover:border-blue-300 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    aria-label="Open full-size UPI QR code"
                  >
                    {!qrImgError ? (
                      <img
                        src={UPI_PAYMENT_INFO.qrImageSrc}
                        alt={`UPI QR Code for ${UPI_PAYMENT_INFO.payeeName} (${UPI_PAYMENT_INFO.upiId})`}
                        referrerPolicy="no-referrer"
                        onError={() => setQrImgError(true)}
                        className="w-full h-full object-contain rounded-lg"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                        <QrCode className="w-10 h-10 mb-1 text-blue-700" />
                        <span className="text-xs font-medium">UPI QR</span>
                      </div>
                    )}
                    <span className="absolute bottom-2 right-2 w-7 h-7 rounded-lg bg-slate-950/80 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrModalOpen(true)}
                    className="mt-2 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                  >
                    Tap to enlarge QR
                  </button>
                </div>

                {/* UPI ID & Method Breakdown */}
                <div className="sm:col-span-7 space-y-4">
                  <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                    <div className="text-xs text-slate-500">
                      Payee: {UPI_PAYMENT_INFO.payeeName} · UPI ID
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm sm:text-base font-bold text-slate-950 truncate">
                        {UPI_PAYMENT_INFO.upiId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-neutral-50 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors duration-150 shrink-0 cursor-pointer"
                      >
                        {copiedUpi ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-blue-700" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {ACCEPTED_PAYMENTS.map((payment, index) => (
                      <div key={payment.method} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                          {index === 0 ? (
                            <QrCode className="w-4 h-4" />
                          ) : (
                            <Smartphone className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-slate-950">
                            {index + 1}. {payment.method}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {payment.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* How Support Works Here */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs font-semibold text-blue-700">
                  6 Months Support · Bug Fixes in 24–48 Hours
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  <span>Included Free Post-Launch</span>
                </span>
              </div>

              <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                How Support Works Here.
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Fast, direct troubleshooting with zero ticket queues—keep operations running without
                delays.
              </p>

              <ol className="mt-6 space-y-3.5">
                {SUPPORT_WORKFLOW.map((item, idx) => {
                  const Icon = SUPPORT_ICONS[idx] ?? Clock;
                  return (
                    <li
                      key={item.step}
                      className="p-4 rounded-xl border border-slate-200 bg-neutral-50 flex items-start gap-4 hover:border-blue-200 transition-colors duration-150"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white border border-blue-200 text-blue-700 flex items-center justify-center shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="text-sm sm:text-base font-bold text-slate-950">
                            {item.title}
                          </div>
                          <span className="font-mono text-xs text-slate-400 tabular-nums">
                            {item.step}.
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {item.detail}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Size Scannable QR Code Lightbox */}
      <AnimatePresence>
        {qrModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setQrModalOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <h4 className="text-base font-bold text-slate-950">Scan to Pay via UPI</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{UPI_PAYMENT_INFO.payeeName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setQrModalOpen(false)}
                  aria-label="Close QR code modal"
                  className="w-9 h-9 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-neutral-50 p-3 flex items-center justify-center">
                <img
                  src={UPI_PAYMENT_INFO.qrImageSrc}
                  alt={`Full-size UPI QR Code for ${UPI_PAYMENT_INFO.upiId}`}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[340px] object-contain rounded-lg"
                />
              </div>

              <div className="mt-4 p-3 rounded-xl bg-neutral-50 border border-slate-200 flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-bold text-slate-950">
                  {UPI_PAYMENT_INFO.upiId}
                </span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                >
                  {copiedUpi ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy UPI ID</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
