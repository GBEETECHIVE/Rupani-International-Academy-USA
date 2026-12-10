import Image from "next/image";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Careers | Rupani Academy USA",
  description:
    "Explore teaching career opportunities at Rupani Academy USA.",
};

const jobListings = [
  {
    title: "Primary Years Programme (PYP) Homeroom Teacher (GRADE 1–5)",
    location: "Rupani Academy Houston",
    subjectAreas: [],
    description:
      "Plan and deliver engaging, age-appropriate instruction for Grades 1–5. Develop learning experiences that build knowledge, skills, curiosity, and student agency. Integrate literacy, math, science, social studies, arts, and wellbeing. Use inquiry, discussion, projects, exploration, and technology. Differentiate instruction to meet diverse needs. Monitor progress through observation and assessment, provide feedback, and communicate with families. Maintain a safe, inclusive classroom with high expectations. Support social-emotional development, independence, and responsibility. Collaborate with colleagues and specialists. Participate in meetings, conferences, training, and school activities. Follow safeguarding, wellbeing, attendance, confidentiality, and conduct policies.",
    qualifications:
      "Bachelor’s degree in elementary/primary education or related field; relevant teaching experience; strong classroom organization and planning skills; effective communication; strong spoken and written English; commitment to inclusion and collaboration.",
    employment: "August 2027 · Full-time employment",
    deadline: "December 15, 2026",
    applicationInstructions:
      "Submit a resume, cover letter, references, and copies of relevant degrees or certifications via email before December 15, 2026. Please identify the subject area or areas you are qualified to teach and describe any PYP, inquiry-based, or international school experience.",
  },
  {
    title: "Middle Years Programme (MYP) Teacher",
    location: "Rupani Academy Houston, Fort Bend, Houston",
    subjectAreas: [
      { subject: "English / Language and Literature", count: "1" },
      { subject: "Language Acquisition", count: "1" },
      { subject: "Individuals and Societies", count: "1" },
      { subject: "Mathematics", count: "1" },
      { subject: "Design / Technology", count: "1" },
      { subject: "Arts", count: "1" },
      { subject: "Physical and Health Education", count: "1" },
    ],
    scienceSubjects: "Biology, Chemistry, and Physics — 1 each",
    scienceNote: "With some flexibility in the lower grades.",
    description:
      "Plan and deliver engaging, age-appropriate instruction for Grades 6–10 in one or more subject areas. Develop learning experiences that build subject knowledge, skills, curiosity, and student agency. Use inquiry, discussion, projects, exploration, and technology. Differentiate instruction to meet diverse needs. Monitor progress through observation and assessment, provide feedback, and communicate with families. Maintain a safe, inclusive classroom with high expectations. Support social-emotional development, independence, and responsibility. Collaborate with colleagues and specialists. Participate in meetings, conferences, training, and school activities. Follow safeguarding, wellbeing, attendance, confidentiality, and conduct policies.",
    qualifications:
      "Bachelor’s degree in relevant subject/education; middle or secondary teaching experience; strong subject knowledge; effective classroom management, planning, assessment and communication skills; strong English; commitment to inclusion and collaboration.",
    employment: "August 2027 · Full-time employment",
    deadline: "December 15, 2026",
    applicationInstructions:
      "Submit a resume, cover letter, references, and copies of relevant degrees or certifications via email before December 15, 2026. Please identify the subject area or areas you are qualified to teach and describe any MYP, inquiry-based, or international school experience.",
  },
];

export default function CareerPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          id="career-hero"
          aria-labelledby="career-heading"
          className="relative isolate overflow-hidden bg-[#faf7ef] px-5 py-7 text-ink sm:px-8 sm:py-9 lg:px-12 lg:py-10"
        >
          <span
            aria-hidden="true"
            className="absolute -right-24 -top-32 -z-10 size-80 rounded-full bg-gold/10 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-40 -left-24 -z-10 size-80 rounded-full bg-[#a00119]/5 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl">
            <div className="grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
              <section className="flex flex-col justify-center rounded-3xl border border-ink/5 bg-white p-5 shadow-[0_16px_50px_rgba(7,23,43,0.07)] sm:p-7 lg:p-8">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a00119]">
                  {/* <span aria-hidden="true" className="h-px w-6 bg-[#a00119]" /> */}
                  Career opportunities
                </p>
                <h1
                  id="career-heading"
                  className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl"
                >
                  Join our growing school community
                </h1>
                <p className="mt-2 text-sm font-semibold text-[#14235f]">
                Inspired by International Baccalaureate Education
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/75 sm:text-[15px]">
                  We&apos;re excited to invite passionate and dedicated
                  educators to join our team. If you&apos;re interested in
                  inspiring young minds and being part of an innovative,
                  growing school community, we&apos;d love to hear from you.
                </p>
                <a
                  href="#open-positions"
                  className="mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  View open positions
                  <span aria-hidden="true">↓</span>
                </a>
              </section>

              <aside className="flex flex-col justify-between rounded-3xl bg-ink p-5 text-white shadow-[0_16px_50px_rgba(7,23,43,0.14)] sm:p-7 lg:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    Help us grow
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/80">
                    Please share this opportunity with qualified teachers and
                    your professional network who may be interested. We&apos;d
                    really appreciate your support!
                  </p>
                  <figure className="relative mt-4 h-36 overflow-hidden rounded-2xl sm:h-44 lg:h-40">
                    <Image
                      src="/images/students-classroom.jpg"
                      alt="Students learning together in a classroom"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </figure>
                </div>
                <p className="mt-4 font-display text-xl font-semibold leading-snug text-gold sm:text-2xl">
                  Join us in nurturing minds, inspiring purpose, and shaping
                  leaders!
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="open-positions"
          className="scroll-mt-24 bg-soft-blue px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15"
        >
          <div className="mx-auto max-w-7xl">
            <header className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#a00119]">
                Open positions
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Find your place on our team
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink/70">
                Explore current teaching opportunities at Rupani Academy
                Houston.
              </p>
            </header>

            <div className="mx-auto mt-9 max-w-5xl space-y-4">
              {jobListings.map((job) => (
                <article key={job.title}>
                  <details className="group rounded-2xl border border-ink/10 bg-white shadow-sm transition-shadow hover:shadow-md">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a00119] sm:px-6 [&::-webkit-details-marker]:hidden">
                      <div className="min-w-0">
                        <h3 className="w-fit cursor-pointer font-display text-lg font-semibold leading-snug text-ink decoration-transparent decoration-2 underline-offset-4 transition-colors hover:underline hover:decoration-[#c99a3b] sm:text-xl">
                          {job.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-[#fff4df] px-2.5 py-1 text-[11px] font-semibold text-[#805400]">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-gold"
                            />
                            Open
                          </span>
                          <span className="rounded-full border border-[#a00119]/20 bg-[#fff7f7] px-2.5 py-1 text-[11px] font-medium text-[#a00119]">
                            Due: {job.deadline}
                          </span>
                        </div>
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff4df] text-[#805400] transition-transform duration-200 group-open:rotate-180">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          className="h-4 w-4"
                          fill="none"
                        >
                          <path
                            d="m3.5 6 4.5 4 4.5-4"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </span>
                    </summary>

                    <div className="border-t border-ink/10 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                      <ul
                        aria-label="Job details"
                        className="flex flex-wrap gap-2"
                      >
                        <li className="rounded-full border border-gold/40 bg-[#fffaf0] px-2.5 py-1 text-[11px] font-medium text-[#805400]">
                          Teaching
                        </li>
                        <li className="rounded-full border border-[#a00119]/15 bg-[#fff7f7] px-2.5 py-1 text-[11px] font-medium text-[#a00119]">
                          {job.location}
                        </li>
                        <li className="rounded-full border border-[#14235f]/15 bg-[#eaf0ff] px-2.5 py-1 text-[11px] font-medium text-[#14235f]">
                          {job.employment}
                        </li>
                      </ul>
                      <h4 className="sr-only">Job Description</h4>
                      <p className="mt-4 text-sm leading-6 text-ink/75">
                        {job.description}
                      </p>

                      {job.subjectAreas.length > 0 && (
                        <section
                          aria-labelledby="myp-subject-areas"
                          className="mt-5 rounded-xl border border-gold/30 bg-[#fffaf0] p-4"
                        >
                          <h4
                            id="myp-subject-areas"
                            className="text-xs font-bold uppercase tracking-[0.12em] text-[#805400]"
                          >
                            Subject Areas
                          </h4>
                          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                            {job.subjectAreas.map(({ subject, count }) => (
                              <li
                                key={subject}
                                className="flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-white px-3 py-2 text-xs text-ink/75"
                              >
                                <span>{subject}</span>
                                <span className="shrink-0 rounded-full bg-[#a00119]/10 px-2 py-1 font-semibold text-[#a00119]">
                                  {count}
                                </span>
                              </li>
                            ))}
                            <li className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-xs text-ink/75">
                              <div className="flex items-center justify-between gap-3">
                                <span>Sciences</span>
                                <span className="shrink-0 rounded-full bg-[#a00119]/10 px-2 py-1 font-semibold text-[#a00119]">
                                  1 each
                                </span>
                              </div>
                              <p className="mt-1">
                                Biology, Chemistry, and Physics
                              </p>
                              <p className="mt-1 text-ink/55">
                                With some flexibility in the lower grades.
                              </p>
                            </li>
                          </ul>
                        </section>
                      )}

                      <h4 className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-ink/65">
                        Desired Qualifications
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-ink/70">
                        {job.qualifications}
                      </p>

                      <div className="mt-5 rounded-xl border border-ink/10 bg-paper p-4">
                        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-ink/65">
                          Application details
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-ink/70">
                          {job.applicationInstructions}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-4 border-t border-ink/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-semibold leading-5 text-[#761225]">
                            Only applicants authorized to work in the United
                            States and able to work in Houston, Texas may apply.
                          </p>
                        </div>
                        <a
                          href="mailto:info@rupaniacademyusa.com"
                          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        >
                          Apply now
                          <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
