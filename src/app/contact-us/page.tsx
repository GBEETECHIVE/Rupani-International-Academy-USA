import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Contact Us | Rupani International Academy",
  description:
    "Contact Rupani International Academy in Houston with questions about admissions, campus visits, and our learning community.",
};

export default function ContactUsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden bg-ink text-white">
          <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              {/* <span aria-hidden="true" className="h-px w-8 bg-gold" /> */}
              Contact Us
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Let&apos;s start a conversation
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">
              Questions about admissions, campus visits, or life at Rupani
              Academy? Send us a message and our team will be happy to help.
            </p>
          </div>
        </section>

        <section className="bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
            <aside className="flex h-full flex-col gap-5">
              <div className="rounded-2xl border border-ink/10 bg-white p-5 sm:p-6">
                <h2 className="font-display text-xl font-semibold text-ink">
                  Visit or call
                </h2>
                <address className="mt-4 space-y-3 text-sm not-italic leading-6 text-ink/70">
                  <p>
                    14602 Presidio Square Boulevard
                    <br />
                    Houston, Texas
                  </p>
                  <a
                    href="tel:+17137775059"
                    className="block font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-[#a67a2c]"
                  >
                    +1 713-777-5059
                  </a>
                  <a
                    href="mailto:info@rupaniacademyusa.com"
                    className="block break-all font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-[#a67a2c]"
                  >
                    info@rupaniacademyusa.com
                  </a>
                </address>
              </div>

              <div className="rounded-2xl bg-[#10213b] p-5 text-white sm:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Admissions
                </p>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Contact our team for programme information, application
                  guidance, or to schedule a campus visit.
                </p>
              </div>
            </aside>

            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
