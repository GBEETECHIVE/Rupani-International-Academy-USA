import Image from "next/image";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Career | Rupani Academy Houston",
  description:
    "Explore teaching career opportunities at Rupani Academy Houston.",
};

export default function CareerPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-paper px-6 py-12 text-ink sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-4xl">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#a00119]">
                {/* <span aria-hidden="true" className="h-px w-8 bg-[#a00119]" /> */}
                Careers
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
                Rupani Academy Houston
              </h1>
              <p className="mt-3 text-xl font-semibold text-[#14235f] sm:text-2xl">
                Inspired by International Baccalaureate Education
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
              <article className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
                  We&apos;re Hiring
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  Join our growing school community
                </h2>
                <p className="mt-5 text-[15px] leading-7 text-ink/75">
                  We&apos;re excited to invite passionate and dedicated educators
                  to join the Rupani Academy team.
                </p>

                <div className="mt-6 rounded-2xl border border-gold/35 bg-[#fffaf0] p-5 sm:p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#a00119]">
                    Open Positions
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold">
                    Primary Year Program &amp; Middle Year Program Teachers
                  </p>
                  <p className="mt-2 text-[15px] leading-6 text-ink/70">
                    Houston, TX
                  </p>
                </div>

                <p className="mt-6 text-[15px] leading-7 text-ink/75">
                  If you&apos;re interested in inspiring young minds and being
                  part of a growing, innovative school community, we&apos;d love
                  to hear from you!
                </p>

                <a
                  href="https://www.texasibschools.org/school-jobs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  Apply here
                  <span aria-hidden="true">→</span>
                </a>
              </article>

              <aside className="flex flex-col justify-between rounded-3xl bg-ink p-6 text-white sm:p-8 lg:p-10">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">
                    Help us grow
                  </p>
                  <p className="mt-5 text-[15px] leading-7 text-white/80">
                    Please share this opportunity with qualified teachers and
                    your professional network who may be interested. We&apos;d
                    really appreciate your support!
                  </p>
                  <figure className="relative mt-6 h-48 overflow-hidden rounded-2xl sm:h-56">
                    <Image
                      src="/images/students-classroom.jpg"
                      alt="Students learning together in a classroom"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </figure>
                </div>
                <p className="mt-10 font-display text-2xl font-semibold leading-snug text-gold sm:text-3xl">
                  Join us in nurturing minds, inspiring purpose, and shaping
                  leaders!
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
