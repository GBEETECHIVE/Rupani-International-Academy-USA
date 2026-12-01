import Image from "next/image";
import Link from "next/link";

const programmes = [
  {
    grades: "Grades 1–5",
    title: "Build strong foundations",
    description:
      "Students build essential skills in reading, writing, mathematics, and exploration through guided learning, creative projects, experiments, and STEAM activities.",
    image: "/images/students-learning.png",
    alt: "A young learner building a colorful classroom project",
  },
  {
    grades: "Grades 6–10",
    title: "Connect learning to life",
    description:
      "Students explore real-world challenges through interdisciplinary projects, research, and hands-on learning across science, technology, humanities, and the arts.",
    image: "/images/student-classroom.png",
    alt: "Students collaborating on a hands-on robotics project",
  },
  {
    grades: "Grades 11–12",
    title: "Prepare for what comes next",
    description:
      "Students deepen their academic knowledge, explore future pathways, and develop independence to pursue college, university, careers, entrepreneurship, technical education, and service.",
    image: "/images/dp-class.png",
    alt: "A graduate celebrating an academic milestone",
  },
];

export function ProgramsSection() {
  return (
    <>
      <section id="programmes" className="scroll-mt-8 px-6 py-14 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1.8fr] lg:items-end">
          <div>
            <p className="mb-3 text-base font-semibold uppercase tracking-[0.18em] text-[#C79C47]">
              THE RUPANI EXPERIENCE
            </p>
            <h2 className="font-display text-3xl leading-tight sm:text-4xl">
              Our Programmes
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#363636]">
              At Rupani Academy, learning combines academic excellence,
              curiosity, creativity, and real-world skills. Our programs
              integrate inquiry-based learning, STEAM, technical education,
              and essential life skills to prepare students for the future.
            </p>
            <Link
              href="#learning"
              className="mt-5 inline-flex rounded-full border border-ink/20 px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              Discover the journey <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {programmes.map((programme) => (
              <article
                key={programme.grades}
                className="h-full overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-36 sm:h-32 lg:h-36">
                  <Image
                    src={programme.image}
                    alt={programme.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#C79C47]">
                    {programme.grades}
                  </p>
                  <h3 className="mt-2 text-sm font-bold leading-snug text-ink">
                    {programme.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#363636]">
                    {programme.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-ink px-6 py-5 text-white sm:px-10 lg:px-12">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Academic Excellence","Building Strong Foundations"],
            ["Future-Ready Skills","Preparing for Tomorrow"],
            ["Critical Thinking","Question, Analyze & Create"],
            ["Digital Literacy","Navigating a Connected World"],
            ["STEAM", "Creativity Meets Innovation"],
            ["Holistic", "Mind, Body & Character"],
          ].map(([value, label]) => (
            <div key={label} className="border-l border-white/15 pl-4 first:border-0 first:pl-0">
              <dt className="font-display text-lg font-bold text-gold">{value}</dt>
              <dd className="mt-1 text-sm leading-5 text-white/70">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
