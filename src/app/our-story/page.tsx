import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Story | Rupani International Academy",
  description:
    "Discover the Houston roots and generational hope behind Rupani International Academy.",
};

export default function OurStoryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[#faf7ef] px-5 py-10 text-[#14235f] sm:px-8 sm:py-14 lg:py-16">
          <span
            aria-hidden="true"
            className="story-orb--right absolute -left-12 -top-8 h-36 w-36 rounded-full bg-[#040d53] blur-[1px] sm:h-40 sm:w-40"
          />
          <span
            aria-hidden="true"
            className="story-orb--left absolute -right-10 top-[28%] h-24 w-24 rounded-full bg-[#a00119] blur-[1px] sm:h-28 sm:w-28"
          />
          <span
            aria-hidden="true"
            className="story-orb--pulse absolute bottom-[-4rem] right-[18%] h-36 w-36 rounded-full bg-[#fcbd03] blur-[1px] sm:h-40 sm:w-40"
          />

          <div className="relative z-10 mx-auto max-w-4xl">
            <header className="text-center">
              <h1 className="font-display text-4xl leading-tight text-[#a00027] sm:text-5xl">
                Our Story
              </h1>
              <span
                aria-hidden="true"
                className="mx-auto mt-2 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#f6b600] to-[#a00027]"
              />
              <p className="mx-auto mt-6 max-w-2xl font-sans text-[15px] leading-7">
                In the early 1980s, a young couple came to Houston to begin a
                new chapter. The city welcomed them, made room for their hopes,
                and became their home. They were embraced as part of its story
                and, with time, began to ask how they might give something back.{" "}
                <mark className="bg-[#ffc400] px-1 text-[#14235f]">
                  A welcome can become a promise.
                </mark>{" "}
                Theirs was to help open doors for children and families, so
                that the gifts of belonging and opportunity could travel from
                one generation to the next.
              </p>
            </header>

            <div className="mx-auto mt-8 grid max-w-4xl items-start gap-4 sm:mt-10 md:grid-cols-3">
              <article className="rounded-2xl bg-[#eaf0ff] p-5 text-[#111c91] shadow-[0_12px_24px_rgba(12,24,70,0.22)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:rotate-1 hover:shadow-[0_20px_34px_rgba(12,24,70,0.3)] motion-reduce:transition-none md:-rotate-1 md:hover:rotate-1 md:p-4 lg:p-5">
                <p className="font-sans text-[15px] leading-[1.65]">
                  We believe human potential begins to unfold from conception.
                  It grows through the care a child receives, the questions
                  they are encouraged to ask, and the people who walk beside
                  them in the earliest years. Our early childhood development
                  work in Houston grows from this belief: that every child
                  deserves a strong beginning, and every family deserves
                  support along the way.
                </p>
              </article>

              <article className="rounded-2xl bg-[#fff0f3] p-5 text-[#a00119] shadow-[0_12px_24px_rgba(12,24,70,0.22)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:-rotate-1 hover:shadow-[0_20px_34px_rgba(12,24,70,0.3)] motion-reduce:transition-none md:mt-3 md:rotate-1 md:hover:-rotate-1 md:p-4 lg:p-5">
                <p className="font-sans text-[15px] leading-[1.65]">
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

              <article className="rounded-2xl bg-[#fff4df] p-5 text-[#805400] shadow-[0_12px_24px_rgba(12,24,70,0.22)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:rotate-1 hover:shadow-[0_20px_34px_rgba(12,24,70,0.3)] motion-reduce:transition-none md:-rotate-1 md:hover:rotate-1 md:p-4 lg:p-5">
                <p className="font-sans text-[15px] leading-[1.65]">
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

            <blockquote className="relative mx-auto mt-9 max-w-3xl rounded-2xl border border-[#f2b600] px-6 py-7 text-center shadow-sm sm:mt-10 sm:px-10 sm:py-8">
              {/* <span
                aria-hidden="true"
                className="absolute left-4 top-1 font-display text-4xl leading-none text-[#ffd35b]"
              >
                “
              </span> */}
              <p className="font-sans text-sm leading-6 sm:text-base sm:leading-7">
                Houston once welcomed a young couple and helped them find a
                home. Rupani Academy carries their hope forward: that children
                will find room to grow, discover purpose, and become caring
                generations who make room for others.
              </p>
              <p className="mt-3 font-sans text-sm font-semibold leading-6 text-[#c50831] sm:text-base">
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
