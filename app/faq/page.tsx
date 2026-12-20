import type { Metadata } from 'next';
import Link from 'next/link';
import { faqItems } from '../lib/site-data';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Read common questions about consultations, confidentiality, and working with Legal Summit Law Firm.',
  alternates: {
    canonical: '/faq',
  },
};

export default function FaqPage() {
  return (
    <main className="text-[#0e1a30]">

      <section className="px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <h1 className="sr-only">Frequently Asked Questions</h1>
<div className="grid gap-6 lg:grid-cols-2">
            {faqItems.map((faq) => (
              <article key={faq.question} className="site-card-solid p-8">
                <h3 className="font-serif text-2xl text-[#0e1a30]">{faq.question}</h3>
                <p className="site-text-muted mt-4 leading-8">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#efefef] bg-white px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-8 lg:px-10">
          <p className="section-label">Still Need Help?</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#0e1a30] sm:text-[3.2rem]">Contact our team for tailored guidance</h2>
          <p className="site-text-muted mt-5 text-lg leading-8">
            If your question relates to a specific matter, we can discuss it in more detail and explain your next options.
          </p>
          <Link href="/contact" className="site-button-primary mt-8">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
