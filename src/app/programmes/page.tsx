import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Programmes | Rupani Academy",
  description:
    "Explore Rupani Academy's connected learning journey from Grades 1–12, shaped for Houston and the world.",
};

const stages = [
  {
    id: "grades-1-5",
    grades: "1–5",
    title: "Build strong foundations",
  },
  {
    id: "grades-6-10",
    grades: "6–10",
    title: "Connect learning to life",
  },
  {
    id: "grades-11-12",
    grades: "11–12",
    title: "Prepare for what comes next",
  },
];

const distinctiveFeatures = [
  "Internationally Minded, Real-World Learning",
  "Two Qualifications. One Powerful Head Start",
  "From Classroom to Career",
  "Leadership, Character, and Service from Day One",
  "Discovering Every Child's Potential",
];

const lifeSkills = [
  "Communication",
  "Collaboration",
  "Critical and creative thinking",
  "Self-management",
  "Resilience",
  "Empathy",
  "Digital and media literacy",
  "Responsible decision-making",
];

const middleYearsSubjects = [
  { subject: "English / Language and Literature", count: "1" },
  { subject: "Language Acquisition", count: "1" },
  { subject: "Individuals and Societies", count: "1" },
  { subject: "Mathematics", count: "1" },
  { subject: "Design / Technology", count: "1" },
  { subject: "Arts", count: "1" },
  { subject: "Physical and Health Education", count: "1" },
];

export default function ProgrammesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <div
            aria-hidden="true"
            className="absolute -left-36 -top-40 size-96 rounded-full bg-[#a00119]/20 blur-3xl"
          />
          <div className="mx-auto grid max-w-7xl items-center md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 md:py-10 lg:px-12 lg:py-12">
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                {/* <span aria-hidden="true" className="h-px w-8 bg-gold" /> */}
                The Rupani experience
              </p>
              <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl xl:text-6xl">
                One connected journey
                <span className="mt-1 block text-gold">
                  A world of possibility
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">
                At Rupani Academy, learning is designed as one connected
                journey. Students build strong academic foundations,
                investigate questions drawn from real life, and learn to use
                what they know to create, communicate, and contribute. Inspired
                by leading educational approaches around the world and shaped
                for Houston, our program brings together rigorous subject
                learning, phenomenon-based exploration, STEAM, technical and
                vocational training, and the life and human skills students
                need to thrive.
              </p>
              <Link
                href="#journey"
                className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the journey
                <span aria-hidden="true">↓</span>
              </Link>
            </div>

            <figure className="group relative min-h-[240px] overflow-hidden sm:min-h-[300px] md:my-6 md:mr-6 md:min-h-[320px] md:rounded-[2rem] lg:my-8 lg:mr-8 lg:min-h-[380px]">
              <Image
                src="/images/students-learning.png"
                alt="A student building a colorful model during a classroom project"
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
              />
              <span className="absolute right-4 top-4 rounded-full border border-white/40 bg-ink/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white backdrop-blur sm:right-6 sm:top-6">
                Grades 1–12
              </span>
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Learning through curiosity, creativity, and action.
              </figcaption> */}
            </figure>
          </div>
        </section>

        <section
          aria-labelledby="features-heading"
          className="bg-paper px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16"
        >
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-ink px-6 py-8 text-white shadow-lg sm:px-10 sm:py-10 lg:px-12 lg:py-12">
            <h2
              id="features-heading"
              className="font-display text-3xl font-semibold leading-tight sm:text-4xl"
            >
              Our Five Distinctive Features
            </h2>
            <ol className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {distinctiveFeatures.map((feature, index) => (
                <li key={feature} className="group min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ink font-display text-sm font-bold text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink motion-reduce:transition-none">
                      0{index + 1}
                    </span>
                    {index < distinctiveFeatures.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-white/15 transition-colors duration-300 group-hover:bg-gold/60 xl:block motion-reduce:transition-none"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-gold motion-reduce:transition-none">
                    {feature}
                  </h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="journey"
          aria-labelledby="journey-heading"
          className="scroll-mt-28 bg-paper px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 flex flex-col gap-2 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                  Explore the journey
                </p>
                <h2
                  id="journey-heading"
                  className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl"
                >
                  Three stage A future taking shape
                </h2>
              </div>
              <p className="text-sm text-ink/60">
                Choose a grade band to learn more.
              </p>
            </div>

            <nav aria-label="Jump to a grade band">
              <ul className="grid gap-3 sm:grid-cols-3">
                {stages.map((stage) => (
                  <li key={stage.id}>
                    <Link
                      href={`#${stage.id}`}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-5"
                    >
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">
                          Grades
                        </span>
                        <span className="mt-1 block font-display text-xl font-semibold text-gold transition-colors group-hover:text-[#a00119]">
                          {stage.grades}
                        </span>
                      </span>
                      <span>
                        <span className="mt-1 block text-sm font-semibold text-ink">
                          {stage.title}
                        </span>
                      </span>
                      <span
                        className="ml-auto text-lg text-ink/40 transition-transform group-hover:translate-y-1"
                        aria-hidden="true"
                      >
                        ↓
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <section
          id="grades-1-5"
          className="scroll-mt-32 bg-soft-blue px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
        >
          <article className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-[280px_minmax(0,1fr)]">
            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-ink p-6 text-white sm:p-8 lg:p-10">
              <span
                aria-hidden="true"
                className="absolute -right-12 -top-12 -z-10 size-44 rounded-full bg-white/5"
              />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">
                  Grades
                </p>
                <p className="mt-1 font-display text-5xl font-semibold leading-none text-gold">
                  1–5
                </p>
              </div>
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  The early years
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  Build strong foundations
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-base leading-7 text-ink/75">
                Students develop as readers, writers, mathematicians, and
                curious observers of the world. Clear teaching and guided
                practice work alongside stories, experiments, creative
                projects, and collaboration. Through age-appropriate STEAM
                activities, students begin exploring science, technology,
                engineering, the arts, and mathematics. They learn to ask
                questions, explain their thinking, solve problems, and take
                pride in their progress.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Reading and writing",
                  "Mathematics",
                  "Creative projects and collaboration",
                  "Science, technology, engineering, arts",
                ].map((area) => (
                  <li
                    key={area}
                    className="flex items-start gap-3 rounded-xl border border-ink/10 bg-paper px-4 py-3 text-sm leading-6 text-ink/75 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="mt-1 text-gold" aria-hidden="true">
                      ✦
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        <section
          id="grades-6-10"
          className="scroll-mt-32 bg-paper px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
        >
          <article className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-white shadow-sm md:items-stretch md:grid-cols-[280px_minmax(0,1fr)]">
            <div className="relative isolate order-1 flex flex-col justify-between overflow-hidden bg-[#a00119] p-6 text-white sm:p-8 lg:p-10 md:order-1 md:min-h-full">
              <span
                aria-hidden="true"
                className="absolute -bottom-12 -right-12 -z-10 size-48 rounded-full bg-white/5"
              />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/70">
                  Grades
                </p>
                <p className="mt-1 font-display text-5xl font-semibold leading-none text-[#fcbd03]">
                  6–10
                </p>
              </div>
              {/* <div className="my-8 flex flex-1 flex-col justify-center">
                <p className="w-fit text-xs font-semibold uppercase tracking-[0.14em] text-white underline decoration-2 underline-offset-4 decoration-[#fcbd03]">
                  Subject areas
                </p>
                <ul className="mt-4 space-y-2">
                  {middleYearsSubjects.map(({ subject, count }) => (
                    <li
                      key={subject}
                      className="flex items-start justify-between gap-2 text-xs leading-5 text-white/90"
                    >
                      <span>{subject}</span>
                      <span
                        className="shrink-0 rounded-full font-semibold bg-white/15 px-2 py-0.5 text-[11px] text-[#fcbd03]"
                      >
                        {count}
                      </span>
                    </li>
                  ))}
                  <li className="text-xs leading-5 text-white/90">
                    <div className="flex items-start justify-between gap-2">
                      <span>Sciences</span>
                      <span
                        style={{ fontWeight: 600 }}
                        className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[11px] text-[#fcbd03]"
                      >
                        1 each
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-white/70">
                      Biology · Chemistry · Physics
                    </p>
                    <p className="text-[11px] leading-5 text-white/70">
                      Flexible in lower grades
                    </p>
                  </li>
                </ul>
              </div> */}
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#fcbd03]">
                  The middle years
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  Connect learning to life
                </h2>
              </div>
            </div>

            <div className="order-2 flex flex-col p-6 sm:p-8 lg:p-10 md:order-2">
              <p className="max-w-4xl text-base leading-7 text-ink/75">
                As students grow, they deepen their understanding of subjects
                and explore how ideas connect. They might investigate how a
                city manages water, how energy choices affect communities, or
                what makes a neighborhood healthy. Drawing on mathematics,
                science, language, humanities, technology, and the arts,
                students research meaningful questions, share their findings,
                and consider possible solutions.
              </p>

              <div className="mt-7 grid flex-1 items-stretch gap-4 lg:auto-rows-fr lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-2xl bg-soft-blue p-5 transition-shadow hover:shadow-md sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a00119]">
                    Create & discover
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    Technology with purpose
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/75">
                    Students also develop their skills in robotics, coding, and
                    artificial intelligence (AI), using design challenges and
                    hands-on projects to test ideas and learn from setbacks.
                    They build an understanding of how technology works and
                    how to use it creatively, responsibly, and ethically.
                  </p>
                </article>
                <article className="flex h-full flex-col rounded-2xl bg-[#e8f0ef] p-5 text-ink transition-shadow hover:shadow-lg sm:p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a00119]">
                    Starting in Grade 8
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                    Skills for real life
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/75">
                    Beginning in Grade 8, students take part in technical and
                    vocational learning alongside their academic studies.
                    Every student will develop at least one practical skill
                    they can carry into adult life supporting future work,
                    further education, entrepreneurship, or everyday
                    independence. Learning through practice, students will
                    build confidence in what they can make, do, and contribute.
                  </p>
                </article>
              </div>
            </div>

          </article>
        </section>

        <section
          id="grades-11-12"
          className="scroll-mt-32 bg-soft-blue px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16"
        >
          <article className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-[280px_minmax(0,1fr)]">
            <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[#fcbd03] p-6 text-ink sm:p-8 lg:p-10">
              <span
                aria-hidden="true"
                className="absolute -right-12 -top-12 -z-10 size-44 rounded-full bg-white/30"
              />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-ink/65">
                  Grades
                </p>
                <p className="mt-1 font-display text-5xl font-semibold leading-none text-ink">
                  11–12
                </p>
              </div>
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                  The senior years
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  Prepare for what comes next
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-base leading-7 text-ink/75">
                In the senior years, students build greater depth,
                independence, and direction. They connect their studies with
                their interests and future goals, preparing for college,
                university, careers, entrepreneurship, technical training,
                and service. We are developing college and university
                connections to help students explore further study and future
                opportunities. Our goal is for every graduate to leave with a
                clear next step and the confidence to pursue it.
              </p>
              <Link
                href="/school-interest-form"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#a00119] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Register your interest
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </section>

        <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                Learning for life
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Life &amp; human skills
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                Across all grades, students develop communication,
                collaboration, critical and creative thinking, self-management,
                resilience, empathy, digital and media literacy, and
                responsible decision-making. These skills help students care
                for their well-being, navigate change, work with others, and
                contribute generously to their communities.
              </p>

              <ul
                aria-label="Life and human skills developed across all grades"
                className="mt-6 flex flex-wrap gap-2"
              >
                {lifeSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-ink/10 bg-paper px-3 py-2 text-sm font-medium text-ink/75"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-l-2 border-gold pl-4 text-base leading-7 text-ink/75">
                Rupani Academy aims to prepare globally aware, caring citizens
                and leaders: young people who are rooted in their communities,
                open to the wider world, and ready to use their knowledge and
                skills in service of others. We bring together global insight,
                strong learning, and practical preparation to make an ambitious
                education attainable for Houston families.
              </p>
            </div>

            <figure className="group relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[480px]">
              <Image
                src="/images/students-campus.png"
                alt="Students sharing ideas and learning together on campus"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Knowledge and skills put to work for others.
              </figcaption> */}
            </figure>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
