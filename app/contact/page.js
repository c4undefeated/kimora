import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | Piel De Kimora",
  description:
    "Get in touch with the Piel De Kimora team — we're here to help with orders, skincare questions, and wholesale inquiries.",
};

const FAQS = [
  {
    q: "How long does shipping take?",
    a: "Orders ship within 1-2 business days and typically arrive within 3-5 business days domestically.",
  },
  {
    q: "Are your products cruelty-free?",
    a: "Yes — every Piel De Kimora product is 100% cruelty-free and we never test on animals.",
  },
  {
    q: "Do you offer wholesale accounts?",
    a: "We do! Reach out through the form below with 'Wholesale' in your message and our team will follow up.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 30-day satisfaction guarantee on all unopened and gently used products.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10 py-16">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs uppercase tracking-[0.3em] text-clay mb-4">
          We&apos;d Love To Hear From You
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-charcoal">
          Get In Touch
        </h1>
        <p className="mt-4 text-charcoal-soft">
          Questions about an order, your skin type, or a partnership? Send
          us a note and our team will respond within 1-2 business days.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-3">
          <ContactForm />
        </div>

        <div className="md:col-span-2 space-y-8">
          <div>
            <h3 className="font-display text-lg text-charcoal mb-2">
              Customer Care
            </h3>
            <p className="text-sm text-charcoal-soft">hello@pieldekimora.com</p>
            <p className="text-sm text-charcoal-soft">+1 (555) 010-2024</p>
          </div>
          <div>
            <h3 className="font-display text-lg text-charcoal mb-2">
              Studio
            </h3>
            <p className="text-sm text-charcoal-soft">
              128 Botanical Way
              <br />
              Los Angeles, CA 90012
            </p>
          </div>
          <div>
            <h3 className="font-display text-lg text-charcoal mb-2">
              Hours
            </h3>
            <p className="text-sm text-charcoal-soft">
              Monday – Friday: 9am – 6pm PST
              <br />
              Saturday: 10am – 4pm PST
            </p>
          </div>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-2xl md:text-3xl text-charcoal text-center mb-10">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto divide-y divide-charcoal/10">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-display text-lg text-charcoal">
                  {f.q}
                </span>
                <span className="text-clay text-xl group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="text-sm text-charcoal-soft mt-3 leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
