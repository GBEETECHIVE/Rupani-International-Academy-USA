import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Community | Rupani International Academy",
  description:
    "Discover how Rupani Academy connects students, families, educators, and Houston through shared learning and service.",
};

export default function OurCommunityPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl items-center md:grid-cols-[1fr_1fr]">
            <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                {/* <span aria-hidden="true" className="h-px w-8 bg-gold" /> */}
                Our community
              </p>
              <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
                We belong to Houston
                <span className="mt-1 block text-gold">
                  And Houston belongs to us
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">
                Community is a shared home and a shared responsibility: we are
                shaped by the people and places around us, and we help shape
                what they can become. At Rupani Academy, that bond reaches from
                each student and family to the surrounding neighborhood and
                the wider city.
              </p>
              <Link
                href="#people-and-partnership"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Meet our community
                <span aria-hidden="true">↓</span>
              </Link>
            </div>

            <figure className="group relative min-h-[280px] overflow-hidden sm:min-h-[360px] md:my-8 md:mr-8 md:min-h-[400px] md:rounded-3xl lg:my-10 lg:mr-10 lg:min-h-[480px]">
              <Image
                src="/images/community-lawn.jpg"
                alt="Students gathered outdoors, learning and spending time together"
                fill
                priority
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                A community shaped by the people who make it.
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="people-and-partnership"
          className="scroll-mt-32 bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                People make the difference
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Learning is a shared effort
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                Our outstanding educators bring knowledge, care, and a belief
                in every student’s potential. They are teachers and mentors:
                listening closely, offering guidance, and helping young people
                find the confidence to lead. Families are essential partners,
                too. Their experiences and hopes help us shape school life
                through learning conversations, family gatherings, shared
                projects, and meaningful participation.
              </p>
              <p className="mt-4 text-base leading-7 text-ink/75">
                Students practice leadership by listening to their communities,
                noticing what could be better, and working with others to
                respond. Through student-led service and community projects,
                they put learning into action, share their skills, and reflect
                on the difference they make. We want service to grow into a
                lasting habit of contribution one that prepares students to
                lead with humility, care, and purpose.
              </p>
            </div>

            <figure className="group relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[500px]">
              <Image
                src="/images/school-event.jpg"
                alt="Community members gathered for a shared learning event"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Students, families, and educators learning side by side.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-soft-blue px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <figure className="group relative min-h-[300px] overflow-hidden rounded-3xl sm:min-h-[380px] lg:min-h-[480px]">
              <Image
                src="/images/students-campus.png"
                alt="Students collaborating on a project and sharing ideas"
                fill
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:px-5">
                Real connections open doors to new possibilities.
              </figcaption>
            </figure>

            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a00119]">
                Connected to a wider world
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                A school connected to its city
              </h2>
              <p className="mt-5 text-base leading-7 text-ink/75">
                Rupani Academy cultivates connections across the United States
                and abroad with colleges and universities, employers, civic
                and cultural institutions, community organizations, and other
                schools. These relationships bring mentors, real-world
                projects, career exploration, and pathways to higher education,
                technical training, entrepreneurship, and public service.
                Students see how the knowledge and skills they build at school
                can open doors and help strengthen the city they call home.
              </p>
              <p className="mt-4 text-base leading-7 text-ink/75">
                We imagine the entire campus as a resource for the surrounding
                community and Houston at large. Classrooms, laboratories, skill
                workshops, the gymnasium, and spaces for music and the arts can
                welcome family learning, community workshops, student
                showcases, cultural gatherings, wellness activities, and
                shared celebrations. The campus is a place where people meet,
                learn from one another, and turn ideas into action.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-ink px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-12 lg:py-15">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
              Shaping what comes next
            </p>
            <blockquote className="mt-4 font-display text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">
              When families, educators, students, institutions, and neighbors
              build something together, a school becomes part of the city’s
              living story.
            </blockquote>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-white/75">
              We belong to Houston, and Houston belongs to us: a shared home, a
              shared responsibility, and a future we shape together.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
