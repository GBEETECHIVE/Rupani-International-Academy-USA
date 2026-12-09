import Image from "next/image";
import Link from "next/link";

const navigation: {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[] = [
  {
    label: "About Us",
    href: "/about-us",
    children: [{ label: "Our Story", href: "/our-story" }],
  },
  { label: "Programmes", href: "/programmes" },
  { label: "Learning", href: "/learning" },
  { label: "Campus life", href: "/campus-life" },
  { label: "Our community", href: "/our-community" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
  // { label: "Admissions", href: "#admissions" },
  // { label: "News", href: "#stories" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" aria-label="Rupani International Academy home" className="flex items-center gap-2.5">
          <span className="relative h-20 w-40 shrink-0">
            <Image
              src="/images/logo.png"
              alt="Rupani International Academy USA"
              fill
              sizes="160px"
              className="object-contain"
            />
          </span>
          {/* <span className="font-display text-[13px] font-bold leading-[1.05] text-ink">
            Rupani
            <br />
            International
            <br />
            Academy
          </span> */}
        </Link>

        <div className="hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-wide text-ink/70 lg:flex">
          <span className="h-7 w-px bg-ink/15" />
          <p>
            The IB inspired Education 
            <br />
            Houston, USA
          </p>
        </div>

        {/* <div className="hidden items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-ink/45 xl:flex">
          <span>Parents</span>
          <span>Students</span>
          <span>Alumni</span>
          <Link href="/career" className="transition-colors hover:text-gold">
            Career
          </Link>
        </div> */}

        <Link
          href="/school-interest-form"
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          School Interest Form
        </Link>

        <nav
          aria-label="Main navigation"
          className="mt-3 hidden w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-ink/10 pt-3 text-sm font-semibold uppercase tracking-[0.08em] text-ink/75 lg:flex lg:gap-x-7"
        >
          {navigation.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative flex shrink-0 items-center gap-1">
                <Link
                  href={item.href}
                  className="transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {item.label}
                </Link>
                <details className="relative">
                  <summary className="flex h-6 w-6 cursor-pointer list-none items-center justify-center rounded-full transition-colors hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
                    <span className="sr-only">More About Us pages</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="h-3 w-3"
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
                  </summary>
                  <div className="absolute left-0 top-full z-50 mt-2 min-w-40 rounded-xl border border-ink/10 bg-white p-2 text-left normal-case tracking-normal shadow-lg">
                    <Link
                      href="/our-story"
                      className="block rounded-lg px-3 py-2 text-xs transition-colors hover:bg-paper hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                    >
                      Our Story
                    </Link>
                  </div>
                </details>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="shrink-0 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <details className="group mt-3 w-full border-t border-ink/10 pt-3 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg py-2 text-sm font-semibold uppercase tracking-[0.08em] text-ink/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&::-webkit-details-marker]:hidden">
            <span>Menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-4 w-4 transition-transform group-open:rotate-180"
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
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="mt-2 grid gap-1 border-t border-ink/10 pt-2 text-sm font-semibold uppercase tracking-[0.08em] text-ink/75"
          >
            {navigation.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-paper hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="ml-4 block rounded-lg border-l-2 border-gold/40 px-4 py-2 text-xs tracking-normal text-ink/65 transition-colors hover:bg-paper hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
