import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Story", href: "/our-story" },
  { label: "Programmes", href: "/programmes" },
  { label: "Learning", href: "/learning" },
  { label: "Campus Life", href: "/campus-life" },
  { label: "Our community", href: "/our-community" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact-us" },
  // { label: "Admissions", href: "#admissions" },
];

export function SiteFooter() {
  return (
    <footer id="admissions" className="scroll-mt-8 bg-ink text-white">
      <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-12 xl:px-16">
          <p className="mb-3 text-base font-semibold uppercase tracking-[0.18em] text-[#C79C47]">
            Admissions
          </p>
          <h2 className="max-w-xl font-display text-4xl leading-tight sm:text-5xl">
            Your Future Starts Here.
          </h2>
          <p className="mt-3 max-w-lg text-xs leading-5 text-white/70">
            Discover an inclusive IB inspired learning community in Houston. Connect
            with our admissions team and plan your campus visit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/school-interest-form"
              className="rounded-full bg-gold px-5 py-3 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Apply now <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/contact-us"
              className="rounded-full border border-white/50 px-5 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Schedule a visit
            </Link>
          </div>
        </div>
        <div className="relative min-h-64 lg:min-h-[330px]">
          <Image
            src="/images/city-sunset.png"
            alt="A city skyline in the evening light"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </div>

      <div aria-hidden="true" className="h-10 bg-white sm:h-12" />

      <div className="px-6 pb-8 pt-10 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.3fr_3fr]">
          <Link
            href="/"
            aria-label="Rupani International Academy home"
            className="flex h-fit items-center gap-3"
          >
            <span className="relative h-24 w-48 shrink-0 overflow-hidden rounded-md bg-white p-1">
              <Image
                src="/images/logo.png"
                alt="Rupani International Academy USA"
                fill
                sizes="192px"
                className="object-contain p-1"
              />
            </span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-semibold leading-5 text-gold underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div
          id="contact"
          className="mx-auto mt-10 grid max-w-7xl gap-6 border-t border-white/15 py-6 sm:grid-cols-2"
        >
          <div>
            <h3 className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold">
              Address
            </h3>
            <p className="text-[10px] leading-4 text-white/70">
              14602 Presidio Square Boulevard,<br />
               Houston Texas
            </p>
            <a
              href="tel:+17137775059"
              className="mt-2 block text-[10px] leading-4 text-white/70 underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              +1 713-777-5059
            </a>
          </div>
          <div>
            <h3 className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-gold">
              Follow our community
            </h3>
            <p className="text-[10px] text-white/70">
              Instagram <span className="mx-1.5 text-white/30">·</span>{" "}
              <a
                href="https://www.linkedin.com/company/rupani-academy-houston/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                LinkedIn
              </a>{" "}
              <span className="mx-1.5 text-white/30">·</span> YouTube{" "}
              <span className="mx-1.5 text-white/30">·</span>{" "}
              <a
                href="https://www.facebook.com/profile.php?id=61596603193717"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Facebook
              </a>
            </p>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-[9px] text-white/50 sm:flex-row sm:justify-between">
          <p>© 2026 Rupani Academy Houston</p>
          <p>
            <Link
              href="/privacy-policy"
              className="text-gold underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Privacy policy
            </Link>
            <span className="mx-1.5">|</span>
            <Link
              href="/terms-of-use"
              className="text-gold underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Terms of use
            </Link>
          </p>
        </div>

        <div className="mx-auto mt-4 max-w-7xl border-t border-dashed border-white/25 pt-4 text-center text-base text-white/50">
          <p>
            Developed by{" "}
            <a
              href="https://gbeetechive.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline underline-offset-2 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              GBeeTechive
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
