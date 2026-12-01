import { BrandLogo } from './BrandLogo';
import { CONTACT_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-950 whitespace-nowrap"
          >
            <BrandLogo size="sm" />
            <span>AK Script Solution</span>
          </a>
          <p className="mt-1.5 text-xs text-slate-500">
            Custom Business Software · Apps Script Automation · Web Development
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600"
        >
          <a href="#services" className="hover:text-slate-950 transition-colors">
            Services
          </a>
          <a href="#clients" className="hover:text-slate-950 transition-colors">
            Clients
          </a>
          <a href="#process" className="hover:text-slate-950 transition-colors">
            Process
          </a>
          <a href="#terms" className="hover:text-slate-950 transition-colors">
            Terms &amp; Support
          </a>
          <a href="#contact" className="hover:text-slate-950 transition-colors">
            Contact
          </a>
        </nav>

        <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
          <a href={CONTACT_INFO.phoneHref} className="font-mono hover:text-slate-950 tabular-nums">
            {CONTACT_INFO.phoneDisplay}
          </a>
          <span aria-hidden="true">·</span>
          <a href={CONTACT_INFO.emailHref} className="hover:text-slate-950">
            {CONTACT_INFO.email}
          </a>
          <span aria-hidden="true">·</span>
          <span>&copy; {new Date().getFullYear()} AK Script Solution</span>
        </div>
      </div>
    </footer>
  );
}
