import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, Phone, ArrowRight } from 'lucide-react';
import { WhatsAppLogo, YouTubeLogo, InstagramLogo } from './SocialLogos';
import { CONTACT_INFO, SERVICES } from '../data/studioData';

interface ContactSectionProps {
  preselectedService: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'brief' | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleCopy = async (text: string, field: 'phone' | 'email' | 'brief') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const formattedBrief = `Project Inquiry for AK Script Solution%0AName: ${encodeURIComponent(
    name.trim()
  )}%0AContact: ${encodeURIComponent(contact.trim())}%0AService: ${encodeURIComponent(
    service
  )}%0ARequirements: ${encodeURIComponent(details.trim())}`;

  const plainBrief = `Project Inquiry for AK Script Solution\nName: ${name.trim()}\nContact: ${contact.trim()}\nService: ${service}\nRequirements: ${details.trim()}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name or company name.');
      return;
    }

    const trimmedContact = contact.trim();
    const isPhoneValid = /^\+?[\d\s-]{8,15}$/.test(trimmedContact);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);

    if (!isPhoneValid && !isEmailValid) {
      setError('Please provide a valid phone number or email address.');
      return;
    }

    if (details.trim().length < 8) {
      setError('Please add a brief note on what you want to build.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details & Social Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold text-blue-700 mb-2">
              Direct Studio Contact
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Tell Us What You Need.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Reach out directly by phone, WhatsApp, or email. We reply within 24 hours and send a
              clear quote and timeline once we align on your scope.
            </p>

            <div className="mt-8 border border-slate-200 rounded-2xl divide-y divide-slate-200 bg-neutral-50 shadow-xs overflow-hidden">
              {/* Phone / WhatsApp */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Phone &amp; WhatsApp</div>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-0.5 block font-mono text-base font-semibold text-slate-950 hover:text-blue-700 tabular-nums"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.phoneDisplay, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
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
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <WhatsAppLogo className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Email</div>
                    <a
                      href={CONTACT_INFO.emailHref}
                      className="mt-0.5 block text-sm sm:text-base font-semibold text-slate-950 hover:text-blue-700 truncate"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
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
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* YouTube & Instagram */}
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={CONTACT_INFO.youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs transition-all duration-150"
                >
                  <YouTubeLogo className="w-6 h-6 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">YouTube</div>
                    <div className="text-xs font-semibold text-slate-950 truncate">
                      {CONTACT_INFO.youtubeHandle}
                    </div>
                  </div>
                </a>

                <a
                  href={CONTACT_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs transition-all duration-150"
                >
                  <InstagramLogo className="w-6 h-6 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500">Instagram</div>
                    <div className="text-xs font-semibold text-slate-950 truncate">
                      {CONTACT_INFO.instagramHandle}
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Project Scope & Quote Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-neutral-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950">
                    Request a Project Quote
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Share your requirement below to prepare a direct brief for WhatsApp or email.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg border border-red-300 bg-red-50 text-xs sm:text-sm font-medium text-red-800"
                  >
                    Error: {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Your Name / Business Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma, Apex Traders"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Phone Number or Email
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g. 9876543210 or name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Primary Service Needed
                  </label>
                  <select
                    id="inquiry-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.number} value={item.title}>
                        {item.number}. {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Workflow or Project Requirements
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Briefly describe what your team currently tracks manually, key reports needed, or website goals."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 resize-y"
                    required
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Includes 6 months post-launch support · Replies within 24 hours
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-xs transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Prepare Project Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="pb-4 border-b border-slate-200">
                  <p className="text-xs font-semibold text-blue-700">Brief Ready</p>
                  <h3 className="mt-1 text-xl font-bold text-slate-950">
                    Send Your Brief to AK Script Solution
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Your inquiry details are validated and formatted. Choose how you would like to
                    send them to our team:
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 whitespace-pre-line font-mono">
                  {plainBrief}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`${CONTACT_INFO.whatsappHref}?text=${formattedBrief}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <WhatsAppLogo className="w-4 h-4 shrink-0" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                      `Project Inquiry: ${service}`
                    )}&body=${formattedBrief}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>

                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {CONTACT_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy(plainBrief, 'brief')}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {copiedField === 'brief' ? (
                      <>
                        <Check className="w-4 h-4 text-blue-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-950 underline underline-offset-4 cursor-pointer"
                  >
                    Edit inquiry details
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
