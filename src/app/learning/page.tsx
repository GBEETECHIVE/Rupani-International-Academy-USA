import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Learning | Rupani Academy",
  description:
    "Discover a learning journey that grows from early childhood through Grades 1–12 and beyond.",
};

const learningApproaches = [
  "Real-world inquiry",
  "STEAM",
  "Robotics",
  "AI",
  "Technical & vocational learning",
];

export default function LearningPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-paper px-6 py-10 text-ink sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#a00119]">
                {/* <span aria-hidden="true" className="h-px w-8 bg-[#a00119]" /> */}
                Learning
              </p>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
                A journey that keeps unfolding
              </h1>
              <p className="mt-5 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
                Learning begins before the first lesson, in a child’s wonder at
                a shadow, a seed, a story, a question asked at home. Our early
                childhood development work honors these first beginnings. At
                Rupani Academy, that curiosity continues through Grades 1-12
                and beyond. Each stage adds something new: deeper knowledge,
                greater independence, and a wider sense of what a person can
                contribute.
              </p>
              <Link
                href="#knowledge-meets-life"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#a00119] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                Explore how we learn
                <span aria-hidden="true">↓</span>
              </Link>
            </div>

            <figure className="group relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[360px] lg:min-h-[440px]">
              <Image
                src="/images/students-learning.png"
                alt="A young learner creating a colorful classroom project"
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Every great journey starts with a question.
              </figcaption> */}
            </figure>
          </div>
        </section>

        <section
          id="knowledge-meets-life"
          className="scroll-mt-32 bg-ink px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-12 lg:py-15"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                Learning by doing
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Where knowledge meets life
              </h2>
              <p className="mt-5 text-base leading-7 text-white/80">
                We want learning to travel: from the page to a project, from a
                question to an experiment, from a new skill to something useful
                in the world. Students explore real questions across subjects,
                use STEAM, robotics, and AI to imagine and make, and learn to
                consider the people and communities their ideas may affect.
                Beginning in Grade 8, technical and vocational learning helps
                each student develop at least one practical skill to carry into
                adult life.
              </p>
              <ul
                aria-label="Learning approaches"
                className="mt-6 flex flex-wrap gap-2"
              >
                {learningApproaches.map((approach) => (
                  <li
                    key={approach}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-white/85"
                  >
                    {approach}
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-l-2 border-gold pl-4">
                <p className="text-base leading-7 text-white/80">
                  Teachers guide this unfolding journey. They help students
                  build strong foundations, make connections, try unfamiliar
                  approaches, and reflect on what they discover. Feedback
                  becomes a compass for the next step: a way to recognize
                  progress, find what needs attention, and keep moving forward.
                </p>
              </div>
            </div>

            <figure className="group relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[360px] lg:min-h-[460px]">
              <Image
                src="/images/student-classroom.png"
                alt="Students collaborating on a hands-on robotics project"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Make, test, reflect, and try again.
              </figcaption> */}
            </figure>
          </div>
        </section>

        <section className="bg-soft-blue px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <figure className="group relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[360px] lg:min-h-[440px]">
              <Image
                src="/images/students-campus.png"
                alt="Older students learning and sharing ideas together on campus"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Learning opens pathways and keeps opening doors.
              </figcaption> */}
            </figure>

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                Learning beyond the classroom
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Learning that travels with you
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                As students grow, their learning opens pathways to college,
                university, careers, and service. Yet graduation is a
                threshold, not an ending. We hope our students leave with the
                habit of asking, the courage to begin again, the skills to
                adapt, and the care to use their knowledge well.
              </p>
              <blockquote className="mt-7 rounded-2xl border border-gold/70 bg-white/70 p-5 sm:p-7">
                <p className="font-display text-lg font-semibold leading-8 text-ink sm:text-xl">
                  A Rupani education should keep something alive within each
                  learner: curiosity that continues to open doors, purpose
                  that gives direction, and compassion that turns learning
                  into contribution.
                </p>
                <p className="mt-4 text-sm leading-6 text-ink/70">
                  That is how a student’s journey can keep unfolding and how
                  one generation’s learning can become a gift to the next.
                </p>
              </blockquote>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
