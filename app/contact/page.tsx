import type { Metadata } from 'next';
import ContactForm from '../components/contact-form';
import { firmInfo } from '../lib/site-data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Legal Summit Law Firm to schedule a consultation with our UK or U.S. legal team.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <main className="text-[#0e1a30]">

      <section className="px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <h1 className="sr-only">Contact Us</h1>
<div className="space-y-4">
              <div className="site-card-soft px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2c4a7c]">Call Us</p>
                <a href={firmInfo.phoneLink} className="mt-2 block font-serif text-2xl text-[#0e1a30]">
                  {firmInfo.phone}
                </a>
              </div>
              <div className="site-card-soft px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2c4a7c]">Email</p>
                <a href={`mailto:${firmInfo.email}`} className="site-text-muted mt-2 block text-base">
                  {firmInfo.email}
                </a>
              </div>
              <div className="site-card-soft px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2c4a7c]">Head Office</p>
                <p className="site-text-muted mt-2 text-base leading-7">{firmInfo.address}</p>
              </div>
              <div className="site-card-soft px-6 py-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2c4a7c]">Office Hours</p>
                <p className="site-text-muted mt-2 text-base leading-7">{firmInfo.hours}</p>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
