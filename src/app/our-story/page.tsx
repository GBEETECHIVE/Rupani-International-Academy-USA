import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Story | Rupani Academy",
  description:
    "Discover the Houston roots and generational hope behind Rupani Academy.",
};

export default function OurStoryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <span
            aria-hidden="true"
            className="story-orb--pulse absolute -right-20 -top-20 size-72 rounded-full bg-gold/10 blur-3xl"
          />
          <div className="mx-auto grid max-w-7xl items-center md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
              <h1 className="max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl xl:text-6xl">
                Our Story
              </h1>
              <span
                aria-hidden="true"
                className="mt-5 block h-1 w-16 rounded-full bg-gold"
              />
              <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                In the early 1980s, a young couple came to Houston to begin a
                new chapter. The city welcomed them, made room for their hopes,
                and became their home. They were embraced as part of its story
                and, with time, began to ask how they might give something back.{" "}
                <mark className="rounded-sm bg-gold px-1 text-ink">
                  A welcome can become a promise.
                </mark>{" "}
                Theirs was to help open doors for children and families, so
                that the gifts of belonging and opportunity could travel from
                one generation to the next.
              </p>
            </div>

            <figure className="group relative min-h-[280px] overflow-hidden sm:min-h-[360px] md:my-6 md:mr-6 md:min-h-[420px] md:rounded-[2rem] lg:my-8 lg:mr-8 lg:min-h-[480px]">
              <Image
                src="/images/city-sunset.png"
                alt="Houston skyline and park at sunset"
                fill
                loading="eager"
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/5"
              />
            </figure>
          </div>
        </section>

        <section className="bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-5 md:grid-cols-3">
              <article className="group relative h-full overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg motion-reduce:transition-none sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf0ff] text-[#111c91] transition-colors duration-300 group-hover:bg-[#111c91] group-hover:text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  >
                    <path d="M12 21s-8.5-4.8-8.5-11a4.8 4.8 0 0 1 8.5-3.1A4.8 4.8 0 0 1 20.5 10c0 6.2-8.5 11-8.5 11Z" />
                    <path d="M8 12h2l1.2-2.2 1.7 4.4 1.1-2.2h2" />
                  </svg>
                </span>
                <p className="mt-5 text-[15px] leading-[1.7] text-ink/75">
                  We believe human potential begins to unfold from conception.
                  It grows through the care a child receives, the questions
                  they are encouraged to ask, and the people who walk beside
                  them in the earliest years. Our early childhood development
                  work in Houston grows from this belief: that every child
                  deserves a strong beginning, and every family deserves
                  support along the way.
                </p>
              </article>

              <article className="group relative h-full overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg motion-reduce:transition-none sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0f3] text-[#a00119] transition-colors duration-300 group-hover:bg-[#a00119] group-hover:text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  >
                    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
                    <path d="M4 6h13m-9 4h8m-8 4h8" />
                  </svg>
                </span>
                <p className="mt-5 text-[15px] leading-[1.7] text-ink/75">
                  Yet a beginning is only the first page. Children need a
                  continuous journey of care, discovery, and learning as they
                  grow. Rupani Academy is being created as the next chapter,
                  connecting the foundations laid in early childhood with a
                  quality education that carries students toward adulthood
                  and possibility. We are working to bring the world’s finest
                  educational approaches within reach of Houston families, at
                  a price our communities can afford.
                </p>
              </article>

              <article className="group relative h-full overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg motion-reduce:transition-none sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff4df] text-[#805400] transition-colors duration-300 group-hover:bg-[#805400] group-hover:text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="m12 7 1.6 3.4L17 12l-3.4 1.6L12 17l-1.6-3.4L7 12l3.4-1.6L12 7Z" />
                  </svg>
                </span>
                <p className="mt-5 text-[15px] leading-[1.7] text-ink/75">
                  Along this journey, we hope to nurture inquirers whose
                  questions keep wonder alive; knowledgeable learners who look
                  closely at their world; thinkers who meet challenges with
                  imagination and judgment; and communicators who bring people
                  together through listening and expression. We hope they grow
                  principled in action and caring toward others; courageous
                  risk-takers ready to adapt; balanced in mind and well-being;
                  and reflective enough to learn from every step.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#fffaf0] px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-ink text-white shadow-lg lg:grid-cols-[0.9fr_1.1fr]">
            <figure className="group relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-[440px]">
              <Image
                src="/images/students-campus.png"
                alt="Students sharing ideas and learning together on campus"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
              />
            </figure>
            <blockquote className="relative flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <span
                aria-hidden="true"
                className="absolute right-7 top-1 font-display text-8xl leading-none text-gold/20 sm:right-10 sm:top-4"
              >
                “
              </span>
              <p className="relative font-display text-lg leading-relaxed text-white/90 sm:text-xl">
                Houston once welcomed a young couple and helped them find a
                home. Rupani Academy carries their hope forward: that children
                will find room to grow, discover purpose, and become caring
                generations who make room for others.
              </p>
              <p className="mt-5 border-l-2 border-gold pl-4 text-sm font-semibold leading-6 text-gold sm:text-base">
                From Houston, we hope to send into the world young leaders
                whose curiosity, courage, and compassion turn that welcome
                into a gift passed from one generation to the next.
              </p>
            </blockquote>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
