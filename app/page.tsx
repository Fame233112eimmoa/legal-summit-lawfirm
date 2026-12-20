import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  firmInfo,
  overviewPoints,
  practiceAreaItems,
  processSteps,
  reasons,
  siteDescription,
  siteName,
  stats,
  testimonialItems,
} from './lib/site-data';

export const metadata: Metadata = {
  title: 'UK & U.S. Legal Counsel',
  description:
    'Legal Summit Law Firm offers a premium, white-glove legal experience across the United Kingdom and United States with clear strategy, responsive counsel, and dependable representation.',
  alternates: {
    canonical: '/',
  },
};

function LocationIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-[#b9c8df]">
      <path d="M12 2.75a6.75 6.75 0 0 0-6.75 6.75c0 4.67 5.01 10.73 6.14 12.03a.78.78 0 0 0 1.22 0c1.13-1.3 6.14-7.36 6.14-12.03A6.75 6.75 0 0 0 12 2.75Zm0 9.5a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-[#b9c8df]">
      <path d="M3.75 5.25h16.5c.83 0 1.5.67 1.5 1.5v10.5c0 .83-.67 1.5-1.5 1.5H3.75c-.83 0-1.5-.67-1.5-1.5V6.75c0-.83.67-1.5 1.5-1.5Zm.38 1.5L12 12.2l7.87-5.45H4.13Zm16.12 1.13-7.82 5.42a.75.75 0 0 1-.86 0L3.75 7.88v9.37h16.5V7.88Z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-[#b9c8df]">
      <path fillRule="evenodd" d="M12 3.75A8.25 8.25 0 1 0 20.25 12 8.26 8.26 0 0 0 12 3.75Zm.75 4.5h-1.5v4.44l3.2 1.92.77-1.28-2.47-1.48V8.25Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="m13.72 5.47 6.03 6.03-6.03 6.03-1.06-1.06 4.22-4.22H4.25v-1.5h12.63l-4.22-4.22 1.06-1.06Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="text-[#0e1a30]">
      <section className="relative isolate overflow-hidden bg-[#0b1629]">
        <Image
          src="/summit-home-hero.jpg"
          alt="Scales of justice and gavel on a law book"
          fill
          priority
          className="-z-20 object-cover object-[65%_center] sm:object-[70%_40%]"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(11,22,41,0.96)_0%,rgba(11,22,41,0.88)_38%,rgba(11,31,63,0.55)_68%,rgba(11,31,63,0.25)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,22,41,0.35)_0%,transparent_30%,transparent_70%,rgba(11,22,41,0.6)_100%)]"
        />

        <div className="mx-auto flex min-h-[700px] max-w-7xl items-center px-6 pb-20 pt-32 sm:px-8 lg:min-h-[820px] lg:px-10 lg:pb-24 lg:pt-40">
          <div className="w-full min-w-0 max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-sm">
              United Kingdom &amp; United States
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#b9c8df]">{siteName}</p>
            <h1 className="mt-4 font-serif text-[2.75rem] leading-[1.04] text-white sm:text-[4rem] lg:text-[4.75rem]">
              Simple, strategic legal counsel for the moments that matter most.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80 sm:text-[1.12rem]">
              {siteDescription} We combine direct communication, careful preparation, and a more elevated client experience so legal
              work feels organized, understandable, and confidently managed from day one.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b1f3f] transition duration-200 hover:bg-[#dfe4ec]"
              >
                Schedule Consultation
                <ArrowIcon />
              </Link>
              <Link
                href="/practice-areas"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white transition duration-200 hover:border-white hover:bg-white/10"
              >
                View Practice Areas
              </Link>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md">
                <LocationIcon />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#b9c8df]">Office</p>
                <p className="mt-2 font-serif text-[1.3rem] leading-snug text-white">{firmInfo.location}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md">
                <MailIcon />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#b9c8df]">Email</p>
                <a
                  href={`mailto:${firmInfo.email}`}
                  className="mt-2 block font-serif text-[1.15rem] leading-snug text-white [overflow-wrap:anywhere] transition hover:text-[#dfe4ec]"
                >
                  {firmInfo.email.split('@')[0]}
                  <wbr />@{firmInfo.email.split('@')[1]}
                </a>
              </div>
              <div className="rounded-[1.5rem] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md">
                <ClockIcon />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#b9c8df]">Hours</p>
                <p className="mt-2 font-serif text-[1.15rem] leading-snug text-white">{firmInfo.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-18 sm:px-8 sm:py-20 lg:px-10 lg:py-22">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="section-label">Selected Practice Areas</p>
            <h2 className="mt-4 max-w-xl font-serif text-[2.6rem] leading-tight text-[#0b1629] sm:text-[3.5rem]">
              A modern legal practice shaped around clarity and composure.
            </h2>
            <p className="site-text-muted mt-5 max-w-xl text-lg leading-8">
              Our interface may be minimal, but the work behind it is rigorous. We focus on legal matters that demand careful judgment,
              clean execution, and steady communication.
            </p>

            <div className="mt-8 space-y-3">
              {overviewPoints.map((point) => (
                <div key={point} className="site-card-soft flex items-start gap-4 p-4">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[#0b1f3f]" />
                  <p className="site-text-muted text-base leading-7">{point}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/about" className="site-button-secondary">
                Learn About the Firm
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {practiceAreaItems.slice(0, 4).map((area) => (
              <article key={area.title} className="site-card-solid p-6">
                <div className="h-1.5 w-16 rounded-full bg-[#0b1f3f]" />
                <h3 className="mt-5 font-serif text-[1.8rem] leading-tight text-[#0e1a30]">{area.title}</h3>
                <p className="site-text-muted mt-3 leading-7">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#efefef] bg-white px-6 py-18 sm:px-8 sm:py-20 lg:px-10 lg:py-22">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch">
          <div className="relative min-h-[360px] overflow-hidden rounded-[2.3rem] border border-[#efefef] bg-[#fcfcfc] sm:min-h-[480px] lg:min-h-[560px]">
            <Image
              src="/lawyer-standing.jpg"
              alt="Attorney standing in office"
              fill
              priority
              className="object-cover object-[center_16%] lg:object-[center_12%]"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/16 via-transparent to-white/18" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <div className="site-card max-w-xs p-6">
                <p className="section-label">Premium Service</p>
                <p className="mt-3 font-serif text-2xl text-[#0e1a30]">Carefully prepared. Quietly confident.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:pl-4">
            <p className="section-label">How We Work</p>
            <h2 className="mt-4 max-w-3xl font-serif text-[2.7rem] leading-tight text-[#0e1a30] sm:text-[3.6rem]">
              Designed to keep legal work clear, composed, and moving forward.
            </h2>
            <p className="site-text-muted mt-5 max-w-2xl text-lg leading-8">
              We have rebuilt the experience around simplicity and signal. Every stage of the relationship is meant to feel more direct,
              better organized, and more premium than a typical legal website or intake process.
            </p>

            <div className="mt-8 space-y-3">
              {processSteps.map((step, index) => (
                <article key={step.title} className="site-card-solid p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f6f6f6] font-serif text-lg text-[#1c3767]">
                      {`0${index + 1}`}
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-[#0e1a30]">{step.title}</h3>
                      <p className="site-text-muted mt-3 leading-7">{step.description}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {reasons.slice(0, 2).map((reason) => (
                <div key={reason.title} className="site-card-soft p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#2c4a7c]">{reason.title}</p>
                  <p className="site-text-muted mt-3 text-sm leading-7">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-18 sm:px-8 sm:py-20 lg:px-10 lg:py-22">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
            <div className="site-card-solid p-7 lg:p-8">
              <p className="section-label">Why Clients Choose Us</p>
              <h2 className="mt-4 font-serif text-[2.45rem] leading-tight text-[#0e1a30] sm:text-[3.2rem]">
                Refined legal support with real-world momentum.
              </h2>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {stats.map(([value, label]) => (
                  <div key={label} className="site-card-soft p-4">
                    <p className="font-serif text-4xl text-[#1c3767]">{value}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#5f6b7d]">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              {testimonialItems.map((testimonial) => (
                <article key={testimonial.name} className="site-card-solid p-7 lg:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2c4a7c]">Client Perspective</p>
                  <p className="mt-4 font-serif text-[1.7rem] leading-[1.45] text-[#0e1a30]">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="mt-5 border-t border-[#efefef] pt-4">
                    <p className="font-serif text-2xl text-[#0e1a30]">{testimonial.name}</p>
                    <p className="site-text-muted mt-1">{testimonial.location}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="site-card-soft mt-6 flex flex-col gap-5 p-7 lg:flex-row lg:items-center lg:justify-between lg:p-8">
            <div>
              <p className="section-label">Next Step</p>
              <h2 className="mt-3 font-serif text-[2.15rem] leading-tight text-[#0e1a30] sm:text-[2.7rem]">
                Ready to discuss your matter with Legal Summit Law Firm?
              </h2>
              <p className="site-text-muted mt-3 max-w-2xl text-lg leading-8">
                Reach out for a clear first conversation. We will help define the issue, the urgency, and the most practical way
                forward.
              </p>
            </div>

            <Link href="/contact" className="site-button-primary shrink-0">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
