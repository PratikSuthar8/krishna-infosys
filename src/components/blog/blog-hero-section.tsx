import Link from "next/link";

export function BlogHeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-[#faf9f6] pt-[122px] pb-10 sm:pt-[146px] sm:pb-14 lg:pt-[154px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 opacity-45 [background-image:linear-gradient(#dfd9d0_1px,transparent_1px),linear-gradient(90deg,#dfd9d0_1px,transparent_1px)] [background-size:36px_36px] [mask-image:linear-gradient(90deg,transparent,black)]"
      />

      <div className="container-main">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-muted"
        >
          <Link
            href="/"
            className="focus-ring transition-colors hover:text-foreground"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-foreground"
          >
            Insights
          </span>
        </nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_0.7fr] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow !text-[#c44a08]">
              Krishna Infosys / Knowledge hub
            </p>

            <h1 className="mt-4 max-w-[900px] text-[clamp(2.9rem,6.3vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground">
              Engineering{" "}
              <br className="hidden sm:block" />

              <span className="text-[#c44a08]">
                insights.
              </span>
            </h1>
          </div>

          <div className="max-w-[430px] border-l-2 border-brand pl-5 pb-1 sm:pl-6">
            <p className="text-base leading-7 text-[#625e58] sm:text-lg sm:leading-8">
              Field notes, practical guides and perspectives on ELV
              design, connected infrastructure and reliable operations.
            </p>

            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
              From the Krishna Infosys engineering team
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}