import { useState, type ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  Boxes,
  CheckSquare,
  Database,
  FileSpreadsheet,
  GitMerge,
  Globe,
  Kanban,
  Receipt,
  TrendingUp,
  Users,
  Workflow,
} from 'lucide-react';
import { SERVICES, SERVICE_FILTERS, type ServiceCategory } from '../data/studioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  '01': Globe,
  '02': Boxes,
  '03': FileSpreadsheet,
  '04': Receipt,
  '05': CheckSquare,
  '06': Database,
  '07': BarChart3,
  '08': Users,
  '09': Workflow,
  '10': GitMerge,
  '11': TrendingUp,
  '12': Kanban,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="py-16 lg:py-24 bg-neutral-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-700 mb-2">
              12 Core Capabilities · Custom Engineered
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Systems Designed for Daily Operations, Not Generic Templates.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From shop-floor gate pass trackers and billing engines to Apps Script automations and
              company websites, every module is built around your exact data flow.
            </p>
          </div>

          {/* Functional Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start lg:self-end"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Elevated Service Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.number] ?? Workflow;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700 transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs font-medium text-slate-400 tabular-nums block">
                        {service.number}.
                      </span>
                      <span className="text-xs text-slate-500">{service.categoryLabel}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 truncate">{service.deliverables}</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
