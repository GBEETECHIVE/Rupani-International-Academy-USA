import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Campus Life | Rupani Academy",
  description:
    "Discover a campus designed to spark reflection, curiosity, creativity, and connection.",
};

const campusSpaces = [
  {
    title: "Imagine & build",
    detail: "Robotics, artificial intelligence, and data science labs",
  },
  {
    title: "Practice & prepare",
    detail: "Skill workshops that turn practice into confidence",
  },
  {
    title: "Create & express",
    detail: "Spaces for music and the arts",
  },
  {
    title: "Move & connect",
    detail: "A gymnasium where teamwork reaches beyond the game",
  },
];

export default function CampusLifePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl items-center md:grid-cols-[1fr_1fr]">
            <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                {/* <span aria-hidden="true" className="h-px w-8 bg-gold" /> */}
                Campus life
              </p>
              <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
                A place that speaks
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">
                Before a lesson begins, a place can already be teaching. We
                are a campus that invites students to pause, notice, and wonder,
                look inward at who they are, and outward at the vast universe
                they belong to. Every corner can become a space for reflection.
                Every pillar, a reminder that we are connected: to one another,
                to nature, to knowledge, and to the world we share.
              </p>
              <Link
                href="#reflection-to-action"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore campus life
                <span aria-hidden="true">↓</span>
              </Link>
            </div>

            <figure className="group relative min-h-[280px] overflow-hidden sm:min-h-[360px] md:my-8 md:mr-8 md:min-h-[400px] md:rounded-3xl lg:my-10 lg:mr-10 lg:min-h-[480px]">
              <Image
                src="/images/school-campus.png"
                alt="Students looking up at an exhibit during a learning visit"
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Spaces that invite us to pause, notice, and wonder.
              </figcaption> */}
            </figure>
          </div>
        </section>

        <section
          id="reflection-to-action"
          className="scroll-mt-32 bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                Curiosity in motion
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                From reflection to action
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                Wonder asks a question; learning gives us ways to explore it.
                In the robotics, artificial intelligence, and data science
                labs, students imagine, design, build, test, and begin again.
                In skill workshops, practice turns into confidence and
                practical ability. In spaces for music and the arts, students
                give shape to what they feel and see. In the gymnasium,
                movement and teamwork teach lessons that reach beyond the game.
              </p>
              <p className="mt-4 text-base leading-7 text-ink/75">
                Each space offers its own invitation to think deeply, create
                boldly, move with purpose, or learn alongside others. Academic
                guidance, learning support, and care for well-being will help
                students find their footing as they grow.
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {campusSpaces.map((space) => (
                  <li
                    key={space.title}
                    className="rounded-xl border border-ink/10 bg-white p-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <h3 className="font-display text-base font-semibold text-ink">
                      {space.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-ink/65">
                      {space.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="group relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[500px]">
              <Image
                src="/images/student-classroom.png"
                alt="Students collaborating on a hands-on robotics project"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Imagine, create, practice, and move with purpose.
              </figcaption> */}
            </figure>
          </div>
        </section>

        <section className="bg-soft-blue px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <figure className="group relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[360px] lg:min-h-[440px]">
              <Image
                src="/images/students-campus.png"
                alt="Students sharing ideas and building connections on campus"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
              />
              {/* <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                A shared place to grow, contribute, and belong.
              </figcaption> */}
            </figure>

            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                A cycle of discovery
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                A living rhythm of learning
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                Campus life moves through a rhythm: reflection opening into
                curiosity, curiosity becoming action, action leading to new
                understanding. Students learn to care for shared spaces,
                support one another, and turn ideas into contributions.
              </p>
              <blockquote className="mt-7 rounded-2xl border border-gold/70 bg-white/70 p-5 sm:p-7">
                <p className="font-display text-lg font-semibold leading-8 text-ink sm:text-xl">
                  We want every student to feel both rooted and connected: at
                  home in their school, awake to the wider world, and ready to
                  take part in shaping it.
                </p>
                <p className="mt-4 text-sm leading-6 text-ink/70">
                  Here, a quiet thought may become a question; a question, a
                  creation; a creation, a gift shared with others. And the
                  cycle begins again.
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
