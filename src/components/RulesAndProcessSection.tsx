import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  ClipboardCheck,
  Code2,
  FileCode2,
  FileSearch,
  FileSpreadsheet,
  LifeBuoy,
  MessageCircle,
  MessageSquare,
  Rocket,
  SlidersHorizontal,
} from 'lucide-react';
import { FIVE_RULES, PROCESS_STEPS } from '../data/studioData';

const RULE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  '01': Building2,
  '02': ClipboardCheck,
  '03': FileCode2,
  '04': MessageSquare,
  '05': LifeBuoy,
};

const PROCESS_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  '01': MessageCircle,
  '02': FileSearch,
  '03': FileSpreadsheet,
  '04': Code2,
  '05': SlidersHorizontal,
  '06': Rocket,
};

export function RulesAndProcessSection() {
  return (
    <section
      id="process"
      className="relative overflow-hidden py-16 lg:py-24 bg-slate-950 text-slate-100 border-b border-slate-800"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.16),transparent_48%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Five Rules We Follow on Every Project */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mb-10"
          >
            <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">
              Operating Discipline
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Five Rules We Follow on Every Project.
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Clear engineering accountability from first requirement discussion through long-term
              post-launch maintenance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {FIVE_RULES.map((rule, index) => {
              const Icon = RULE_ICONS[rule.number] ?? Building2;
              return (
                <motion.div
                  key={rule.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-6 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-blue-500/50 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                        {rule.number}.
                      </span>
                    </div>
                    <h3 className="text-base font-bold tracking-wide text-white">{rule.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {rule.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="my-14 lg:my-20 border-t border-slate-800" />

        {/* Part 2: The Process — 6 Steps */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-400 tracking-wide mb-2">
                Delivery Workflow
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                The Process — 6 Steps.
              </h2>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              Every milestone is reviewed with your team before moving forward—from initial brief to
              six months of included support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = PROCESS_ICONS[step.number] ?? Code2;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-blue-500/40 transition-colors duration-200 p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-blue-400 tabular-nums">
                      Step {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-wide text-white">{step.title}</h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
