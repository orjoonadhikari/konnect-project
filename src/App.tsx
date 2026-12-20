import { useState, useEffect } from 'react';
import { ArrowRight, Check, User } from 'lucide-react';
import { Header } from './components/Header';
import { BrandLogo } from './components/BrandLogo';
import { FttxDiagram } from './components/FttxDiagram';
import { ProjectGallery } from './components/ProjectGallery';
import { ServiceMapSection } from './components/ServiceMapSection';
import { LifeGallerySection } from './components/LifeGallerySection';
import { ContactSection } from './components/ContactSection';
import {
  IMAGES,
  COMPANY_INFO,
  HERO_METRICS,
  INFRASTRUCTURE_RESOURCES,
  FIBER_SERVICES,
  TECH_CAPABILITIES,
  CORE_VALUES,
  CLIENTS,
  ROADMAP_STEPS,
  ADVANTAGE_POINTS,
} from './data/companyData';

function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'user',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: 'user' | 'hero';
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 dark:from-slate-900 dark:via-[#0d182d] dark:to-slate-950 text-slate-600 dark:text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackIcon === 'user' && <User className="w-12 h-12 text-slate-400 dark:text-slate-600 mb-2" />}
        <span className="text-xs px-4 text-center">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('konnect-theme', theme);
    } catch {
      // Storage may be unavailable in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-50 dark:bg-[#070B14] text-slate-900 dark:text-slate-100 flex flex-col transition-colors"
    >
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="flex-1">
        {/* Hero Section: Split-screen proposition + visual carrier, KPI strip cleanly below */}
        <section className="relative overflow-hidden bg-slate-50 dark:bg-[#070B14] transition-colors">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-5">
                  Damkal Marg, Dhobighat-3, Lalitpur · ISO 9001 Certified
                </p>
                <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-slate-50 mb-6">
                  Engineering Nepal&apos;s aerial and underground fiber backbone
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
                  End-to-end telecom infrastructure, FTTH deployment, and 24×7 managed field operations for ISPs, telecom operators, enterprises, and government utilities.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#coverage-map"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-500 active:bg-red-700 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#070B14]"
                  >
                    Explore Service Map
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-100 border border-slate-300 dark:text-slate-200 dark:hover:text-white dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    View Project Gallery
                  </a>
                </div>
                <p className="mt-8 text-xs text-slate-500 dark:text-slate-400 tracking-[0.02em]">
                  Survey · Planning · Design · Deployment · Operations · Supply
                </p>
              </div>

              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 min-h-[280px] lg:min-h-[440px] shadow-md dark:shadow-none">
                <ResilientImage
                  src={IMAGES.heroBackbone}
                  alt="Telecom fiber optic backbone tower overlooking the Kathmandu and Lalitpur valley at twilight"
                  className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto lg:h-full"
                  fallbackIcon="hero"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-300">Nationwide Operations</p>
                    <p className="text-sm font-semibold text-white">Established 2022 · All 7 Provinces</p>
                  </div>
                  <p className="text-xs font-mono text-slate-300 tabular-nums">
                    Lalitpur Head Office · 24×7 Dispatch
                  </p>
                </div>
              </div>
            </div>

            {/* Full-width 4-column KPI strip below hero split */}
            <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800/90 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 font-mono tabular-nums tracking-tight">
                      {metric.value}
                    </span>
                    {metric.unit && (
                      <span className="text-sm font-medium text-blue-700 dark:text-blue-400">
                        {metric.unit}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities & Equipment Strength */}
        <section
          id="capabilities"
          className="py-20 lg:py-28 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
                  Core Capabilities
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                  One accountable partner from route survey to live network maintenance
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Konnect Solutions combines dedicated trenching and aerial rigging crews with certified ISO 9001 quality management and digital operations tracking.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {FIBER_SERVICES.map((service) => (
                  <article
                    key={service.number}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] p-6 flex flex-col transition-colors"
                  >
                    <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums mb-3">
                      {service.number}.
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-2 leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mt-auto pt-4 border-t border-slate-200 dark:border-slate-800/80">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                        >
                          <span
                            className="mt-1.5 w-1 h-1 rounded-full bg-red-600 dark:bg-red-500 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Workforce & Technical Resource Ledger */}
            <div className="pt-12 border-t border-slate-200 dark:border-slate-800/80">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
                    Workforce &amp; dedicated field equipment
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Deployment-ready inventory staged across regional depots for rapid SLA restoration.
                  </p>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md md:text-right">
                  {TECH_CAPABILITIES.join(' · ')}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
                {INFRASTRUCTURE_RESOURCES.map((res) => (
                  <div
                    key={res.label}
                    className="border-t border-slate-200 dark:border-slate-800 pt-4"
                  >
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                      {res.value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {res.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive FTTx Network Architecture Section */}
        <section
          id="architecture"
          className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-3">
                Network Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
                Integrated underground and aerial FTTx signal topology
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Switch layers below to inspect how optical signals move from our Central Office hub through underground vaults and aerial ADSS pole corridors to enterprise and residential premises.
              </p>
            </div>
            <FttxDiagram theme={theme} />
          </div>
        </section>

        {/* Filterable Project Gallery with Lightbox */}
        <ProjectGallery />

        {/* Interactive Google Maps Service Map */}
        <ServiceMapSection theme={theme} />

        {/* Clients & Partners */}
        <section className="py-20 lg:py-24 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">
                  Clients &amp; Partners
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  Trusted by Nepal&apos;s leading telecom operators, ISPs, and utilities
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Serving telecom, broadband, enterprise, and government infrastructure.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-slate-200 dark:border-slate-800/90">
              {CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="p-6 border-r border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/70 hover:bg-slate-100/80 dark:bg-[#0F172A]/60 dark:hover:bg-[#0F172A] transition-colors flex flex-col justify-between min-h-[112px]"
                >
                  <span className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {client.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                    {client.sector}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership, Vision, Mission & Core Values */}
        <section
          id="leadership"
          className="py-20 lg:py-28 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-slate-800/70 transition-colors"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            {/* CEO Feature Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20">
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-200 dark:bg-slate-950 aspect-[3/4] max-w-sm mx-auto lg:max-w-none shadow-sm dark:shadow-none">
                  <ResilientImage
                    src={IMAGES.ceoPortrait}
                    alt={`${COMPANY_INFO.ceo.name}, ${COMPANY_INFO.ceo.role}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-3">
                  Executive Leadership
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-1">
                  {COMPANY_INFO.ceo.name}
                </h2>
                <p className="text-base text-blue-700 dark:text-blue-400 font-medium mb-6">
                  {COMPANY_INFO.ceo.role}
                </p>
                <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed mb-5 max-w-2xl">
                  &ldquo;{COMPANY_INFO.ceo.message}&rdquo;
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mb-10">
                  {COMPANY_INFO.ceo.bio}
                </p>

                {/* Vision & Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                      Our Vision
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {COMPANY_INFO.vision}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-2">
                      Our Mission
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {COMPANY_INFO.missionIntro}
                    </p>
                    <ul className="space-y-1.5">
                      {COMPANY_INFO.missionPillars.map((pillar) => (
                        <li
                          key={pillar}
                          className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Team */}
            <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800/80">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div className="max-w-3xl">
                  <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">Core Team</p>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-3">
                    Hands-on leadership behind every corridor and splice
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    Led by seasoned telecom, fiber, and operations specialists uniting 1,044+ professionals and 870+ field technicians across all seven provinces. Together, our regional managers, NOC engineers, and rapid-response crews uphold ISO 9001 quality and 24×7 reliability nationwide.
                  </p>
                </div>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                  1,044+ Staff · 870+ Field Technicians
                </p>
              </div>

              <figure className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm dark:shadow-none">
                <ResilientImage
                  src={IMAGES.coreTeam}
                  alt="Konnect Solutions Pvt. Ltd. core operations and field leadership team"
                  className="w-full h-auto max-h-[620px] object-cover object-top"
                  fallbackIcon="hero"
                />
                <figcaption className="px-5 py-3.5 bg-white dark:bg-[#0F172A] border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-slate-600 dark:text-slate-400">
                  <span>Konnect Solutions Core Leadership &amp; Operations Team</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    Bagmati · Koshi · Madhesh · Gandaki · Lumbini · Karnali · Sudurpashchim
                  </span>
                </figcaption>
              </figure>
            </div>

            {/* Core Values */}
            <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800/80">
              <div className="max-w-2xl mb-10">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
                  Core Values
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  Six principles guiding every field deployment
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
                {CORE_VALUES.map((val) => (
                  <div
                    key={val.number}
                    className="border-t border-slate-200 dark:border-slate-800 pt-5"
                  >
                    <span className="text-xs font-mono text-red-600 dark:text-red-400 tabular-nums">
                      {val.number}.
                    </span>
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mt-2 mb-2">
                      {val.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Future Roadmap & Konnect Advantage */}
        <section className="py-20 lg:py-24 bg-white dark:bg-[#0B1120] border-t border-slate-200 dark:border-slate-800/70 transition-colors">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-red-600 dark:text-red-400 mb-2">
                  Strategic Roadmap
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-4">
                  Seven initiatives expanding capability and national reach
                </h2>
                <ol className="space-y-3.5 mt-6">
                  {ROADMAP_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="flex items-baseline gap-4 pb-3.5 border-b border-slate-200 dark:border-slate-800/70 last:border-b-0"
                    >
                      <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                        {item.step}
                      </span>
                      <span className="text-sm text-slate-800 dark:text-slate-200">{item.title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400 mb-2">
                  The Konnect Advantage
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-6">
                  Why operators consolidate operations with us
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {ADVANTAGE_POINTS.map((adv) => (
                    <div
                      key={adv.title}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0F172A] p-5 transition-colors"
                    >
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                        {adv.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {adv.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team & Company Culture Gallery */}
        <LifeGallerySection />

        {/* Contact & RFP Form */}
        <ContactSection />
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-slate-100 dark:bg-[#050811] border-t border-slate-200 dark:border-slate-800/80 py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <BrandLogo showSubtitle size="sm" />
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {COMPANY_INFO.address} · {COMPANY_INFO.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            <a
              href="#capabilities"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Capabilities
            </a>
            <a
              href="#architecture"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Network
            </a>
            <a
              href="#projects"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#coverage-map"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Coverage Map
            </a>
            <a
              href="#gallery"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Gallery
            </a>
            <a
              href="#contact"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {COMPANY_INFO.name}
          </p>
        </div>
      </footer>
    </div>
  );
}
