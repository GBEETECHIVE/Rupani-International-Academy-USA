import Image from "next/image";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "About Us | Rupani Academy Houston",
  description:
    "Discover Rupani Academy Houston's theory of change and distinctive Grade 1-12 learning journey.",
};

const distinctiveFeatures = [
  {
    title: "Learning Beyond the Classroom",
    icon: "explore",
    description:
      "Education comes alive through exploration, experimentation, inquiry, and real-world projects. Students connect academic knowledge with practical applications, developing curiosity, critical thinking, creativity, and problem-solving skills that extend far beyond textbooks.",
  },
  {
    title: "Internationally Minded Education",
    icon: "globe",
    description:
      "Guided by the International Baccalaureate educational philosophy and Learner Profile, our approach nurtures knowledgeable, compassionate, principled, reflective, and open-minded individuals who are prepared to thrive in an interconnected world.",
  },
  {
    title: "Two Qualifications. One Powerful Head Start.",
    icon: "cap",
    description:
      "Our senior academic pathway is being designed to enable students to graduate with both an International Baccalaureate Diploma and an Associate Degree, providing a stronger foundation for higher education, potential college credit savings, and future professional opportunities.",
  },
  {
    title: "Signature Allied Health Pathway",
    icon: "health",
    description:
      "Our distinctive Allied Health pathway introduces students to the intersection of science, technology, healthcare, and human compassion. Through progressive learning and planned engagement with healthcare professionals, students discover career possibilities and develop an understanding of how their knowledge can improve lives.",
  },
  {
    title: "Leadership from Day One",
    icon: "lead",
    description:
      "Leadership is not reserved for senior students. From their first day at school, students are encouraged to take initiative, express ideas, embrace responsibility, work collaboratively, and contribute to their communities. Leadership becomes a daily practice rather than an occasional opportunity.",
  },
  {
    title: "Real-World Connections and Career Exploration",
    icon: "network",
    description:
      "Through planned connections with universities, employers, healthcare professionals, and community organizations, students will gain exposure to professional environments, mentorship, workplace visits, and practical experiences that help them make informed decisions about their futures.",
  },
  {
    title: "Connected Learning Across Disciplines",
    icon: "connect",
    description:
      "Mathematics, science, technology, and language are brought together through meaningful learning experiences. Students learn to interpret evidence, investigate challenges, communicate effectively, and apply knowledge across disciplines to solve real-world problems.",
  },
  {
    title: "Education of the Whole Child",
    icon: "whole",
    description:
      "Academic excellence is complemented by sports, performing arts, cultural experiences, creative expression, and extracurricular activities. Our approach supports intellectual, physical, emotional, social, and ethical development, allowing every student to discover and develop their individual strengths.",
  },
  {
    title: "Character, Compassion, and Service",
    icon: "heart",
    description:
      "We believe the true value of education lies in how knowledge is used to improve the lives of others. Through meaningful service, collaborative experiences, and everyday interactions, students develop empathy, integrity, social responsibility, and a lifelong commitment to contributing to society.",
  },
  {
    title: "A Purposeful Journey from Grade 1 to Grade 12",
    icon: "journey",
    description:
      "Every stage of education builds toward the next. Curiosity and discovery in the early years evolve into exploration and skill development in the middle years, followed by academic specialization, career preparation, and university readiness in the senior years.",
  },
];

const journeyStages = [
  { years: "Grades 1–5", label: "Curiosity & discovery" },
  { years: "Grades 6–8", label: "Exploration & skills" },
  { years: "Grades 9–10", label: "Focus & direction" },
  { years: "Grades 11–12", label: "Preparation & purpose" },
];

function FeatureIcon({ name }: { name: string }) {
  const sharedProps = {
    "aria-hidden": true as const,
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  return (
    <svg {...sharedProps}>
      {name === "explore" && (
        <>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5M10.8 7.5v6.6M7.5 10.8h6.6" />
        </>
      )}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3c2.4 2.5 3.5 5.5 3.5 9s-1.1 6.5-3.5 9c-2.4-2.5-3.5-5.5-3.5-9S9.6 5.5 12 3Z" />
        </>
      )}
      {name === "cap" && (
        <>
          <path d="m2.5 9.5 9.5-5 9.5 5-9.5 5-9.5-5Z" />
          <path d="M6 11.5v5c3.8 2.8 8.2 2.8 12 0v-5M21.5 10v6" />
        </>
      )}
      {name === "health" && (
        <>
          <path d="M12 21s-8.5-4.8-8.5-11a4.8 4.8 0 0 1 8.5-3.1A4.8 4.8 0 0 1 20.5 10c0 6.2-8.5 11-8.5 11Z" />
          <path d="M8.5 12h2l1.2-2.2 1.7 4.4 1.1-2.2h1" />
        </>
      )}
      {name === "lead" && (
        <>
          <path d="M5 21V4m0 1h12l-2.5 3L17 11H5" />
          <path d="m10 15 .7 1.4 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2L10 15Z" />
        </>
      )}
      {name === "network" && (
        <>
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="18" r="2.5" />
          <circle cx="19" cy="18" r="2.5" />
          <path d="m10.7 7.2-4.4 8.6m7-8.6 4.4 8.6M7.5 18h9" />
        </>
      )}
      {name === "connect" && (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M10 6.5h4M7.5 10l2.5 4m6.5-4-2.5 4" />
        </>
      )}
      {name === "whole" && (
        <>
          <circle cx="12" cy="7" r="3" />
          <path d="M5 20v-1a7 7 0 0 1 14 0v1M3 8h2m14 0h2M12 2V1" />
        </>
      )}
      {name === "heart" && (
        <>
          <path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10A4.3 4.3 0 0 1 12 6.2a4.3 4.3 0 0 1 8.5 2.6Z" />
          <path d="m8 11 2.2 2.2L16 8" />
        </>
      )}
      {name === "journey" && (
        <>
          <circle cx="5" cy="18" r="2" />
          <circle cx="19" cy="6" r="2" />
          <path d="M7 18h3a3 3 0 0 0 3-3v-3a3 3 0 0 1 3-3h1M14 6h3" />
        </>
      )}
    </svg>
  );
}

export default function AboutUsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden bg-[#faf7ef] px-6 py-12 text-ink sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div className="relative z-10">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#a00119]">
                <span aria-hidden="true" className="h-px w-8 bg-[#a00119]" />
                About Rupani Academy
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
                THE THEORY
                <span className="block text-[#a00119]">OF CHANGE</span>
              </h1>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-ink/60 sm:text-base">
                Rupani Academy Houston, USA
              </p>
              <blockquote className="mt-7 border-l-2 border-gold pl-5">
                <p className="font-display text-xl italic leading-snug sm:text-2xl">
                  &ldquo;the future is what you leave behind you&rdquo;
                </p>
                <footer className="mt-2 text-sm leading-6 text-ink/60">
                  Hazir Imam, Inauguration of the Aga Khan Academy Maputo in
                  Maputo, Mozambique
                </footer>
              </blockquote>
              <p className="mt-7 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
                Rupani Academy is a school for the journey from Grade 1 to Grade
                12 and for the life that begins beyond it. Here, learning moves
                beyond the page and comes alive through questions,
                conversations, experiments, projects, and encounters with the
                world around us. Students learn with one another, from one
                another, and from people whose work shapes their communities.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-xl pb-8 pr-6 sm:pb-10 sm:pr-10">
              <figure className="group relative h-[340px] overflow-hidden rounded-[2rem] shadow-xl sm:h-[440px]">
                <Image
                  src="/images/students-campus.png"
                  alt="Students sharing ideas and learning together on campus"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-5 left-5 right-5 text-white sm:bottom-7 sm:left-7">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                    Learn together. Grow together.
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                    A journey shaped by possibility
                  </p>
                </figcaption>
              </figure>
              <figure className="absolute bottom-0 right-0 h-32 w-40 overflow-hidden rounded-2xl border-4 border-[#faf7ef] shadow-lg sm:h-40 sm:w-52">
                <Image
                  src="/images/student-voices.png"
                  alt="Students collaborating on a hands-on learning project"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </figure>
              <div className="absolute -left-3 top-6 hidden rounded-2xl bg-white px-4 py-3 shadow-lg sm:block">
                <p className="text-xs font-bold uppercase tracking-wide text-[#a00119]">
                  Grade 1–12
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  One purposeful journey
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-ink px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                  One educational journey
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  A lifetime of possibilities.
                </h2>
              </div>
              <p className="max-w-2xl text-[15px] leading-7 text-white/70">
                Every stage builds toward the next, opening new ways to explore,
                grow, and prepare for what comes after school.
              </p>
            </div>
            <ol className="relative mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {journeyStages.map((stage, index) => (
                <li key={stage.years} className="relative flex gap-4 lg:block">
                  <div className="flex shrink-0 flex-col items-center lg:block">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-ink font-display text-sm font-bold text-gold">
                      0{index + 1}
                    </span>
                    {index < journeyStages.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mt-2 h-full w-px bg-white/15 lg:absolute lg:left-5 lg:top-5 lg:mt-0 lg:h-px lg:w-[calc(100%-1rem)]"
                      />
                    )}
                  </div>
                  <div className="pb-2 lg:mt-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                      {stage.years}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold">
                      {stage.label}
                    </h3>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-paper px-6 py-14 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <header className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#a00119]">
                Learning with purpose
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Our Distinctive Features
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-ink/65">
                Explore the ideas and experiences that shape a Rupani education.
                Open each feature to read more.
              </p>
            </header>

            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {distinctiveFeatures.map((feature, index) => (
                <li key={feature.title}>
                  <article
                    tabIndex={0}
                    className="group/card h-full rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-[#fffaf0] hover:shadow-[0_16px_36px_rgba(7,23,43,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a00119] sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff4df] text-[#a00119] transition-colors duration-300 group-hover/card:bg-[#a00119] group-hover/card:text-white group-focus-within/card:bg-[#a00119] group-focus-within/card:text-white">
                        <FeatureIcon name={feature.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-bold tracking-[0.14em] text-[#a00119] transition-colors group-hover/card:text-[#805400]">
                          FEATURE {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-2 block font-display text-lg font-semibold leading-snug text-ink">
                          {feature.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-lg text-ink/60 transition-all duration-300 group-hover/card:rotate-45 group-hover/card:bg-gold group-hover/card:text-ink group-focus-within/card:rotate-45 group-focus-within/card:bg-gold group-focus-within/card:text-ink"
                      >
                        +
                      </span>
                    </div>
                    <p className="mt-0 max-h-0 overflow-hidden border-t-0 border-ink/10 pt-0 text-sm leading-6 text-ink/70 opacity-0 transition-all duration-300 group-hover/card:mt-4 group-hover/card:max-h-60 group-hover/card:border-t group-hover/card:pt-4 group-hover/card:opacity-100 group-focus-within/card:mt-4 group-focus-within/card:max-h-60 group-focus-within/card:border-t group-focus-within/card:pt-4 group-focus-within/card:opacity-100 [@media(hover:none)]:mt-4 [@media(hover:none)]:max-h-96 [@media(hover:none)]:border-t [@media(hover:none)]:pt-4 [@media(hover:none)]:opacity-100">
                      {feature.description}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#fffaf0] px-6 py-14 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-lg lg:grid-cols-[0.9fr_1.1fr]">
            <figure className="group relative min-h-[300px] lg:min-h-[500px]">
              <Image
                src="/images/community-lawn.jpg"
                alt="Students and community members learning and connecting together"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wide text-ink">
                Knowledge in service of others
              </figcaption>
            </figure>
            <div className="p-6 sm:p-10 lg:p-12">
              <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#a00119]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M12 21s-8.5-4.8-8.5-11a4.8 4.8 0 0 1 8.5-3.1A4.8 4.8 0 0 1 20.5 10c0 6.2-8.5 11-8.5 11Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Our Promise
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Preparing a generation to shape a better future.
              </h2>
              <p className="mt-5 text-[15px] leading-7 text-ink/70 sm:text-base">
                At Rupani Academy Houston, we are preparing a generation that
                is academically accomplished, professionally prepared, socially
                responsible, and empowered to shape a better future.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Academically accomplished",
                  "Professionally prepared",
                  "Socially responsible",
                  "Empowered to shape the future",
                ].map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3 text-sm font-semibold text-ink"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8f0ef] text-[#a00119]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="m3 8 3.2 3.2L13 4.5" />
                      </svg>
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-l-2 border-gold pl-4 font-display text-lg font-semibold leading-relaxed text-[#a00119] sm:text-xl">
                We educate not just for the next grade, but for the next
                generation.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
