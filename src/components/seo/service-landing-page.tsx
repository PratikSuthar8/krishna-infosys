import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ServiceLinks } from "@/components/seo/service-links";
import type { ServiceLanding } from "@/data/service-landings";
import { absoluteUrl, siteConfig } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

const container =
  "mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 xl:px-16";

function EnquiryLink({ label }: { label: string }) {
  return (
    <Link
      href="/contact"
      data-analytics-event="service_enquiry"
      data-analytics-location="service_domain"
      className="inline-flex min-h-14 items-center gap-4 rounded-full bg-[#171717] px-7 text-sm font-semibold !text-white hover:bg-[#c54b0b]"
    >
      {label}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function ServiceLandingPage({
  service,
}: {
  service: ServiceLanding;
}) {
  const url = absoluteUrl(service.path);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
    { name: service.parentName, path: service.parentPath },
    { name: service.name, path: service.path },
  ];

  return (
    <main className="bg-[#f3f1ec] text-[#171717]">
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url,
        provider: {
          "@id": `${siteConfig.url}/#business`,
        },
        areaServed: {
          "@type": "City",
          name: "Ahmedabad",
        },
      }} />

      <section className="border-b border-black/10 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-black/65">
              {breadcrumbs.map((item, index) => (
                <li key={item.path} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page">{item.name}</span>
                  ) : (
                    <Link href={item.path} className="hover:underline">
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[#c54b0b]">
                ELV Systems Integration / Ahmedabad
              </p>
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-black/70 md:text-lg">
                {service.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <EnquiryLink label="Discuss your requirements" />
                <Link
                  href="/amc-support"
                  className="inline-flex min-h-14 items-center rounded-full border border-black/20 px-7 text-sm font-semibold"
                >
                  AMC &amp; Support
                </Link>
              </div>
            </div>

            <aside className="rounded-2xl border border-black/10 bg-white p-7 lg:p-9">
              <h2 className="text-xl font-semibold">Service capabilities</h2>
              <ul className="mt-6 space-y-4">
                {service.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-black/75">
                    <Check size={18} className="mt-1 shrink-0 text-[#c54b0b]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className={container}>
          <div className="grid gap-6 md:grid-cols-2">
            {service.sections.map((section) => (
              <article key={section.title} className="rounded-2xl border border-black/10 p-7 lg:p-9">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="mt-5 leading-8 text-black/70">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 py-16 lg:py-24">
        <div className={container}>
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Applications and industries
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.applications.map((application) => (
              <li key={application} className="rounded-xl border border-black/10 bg-white p-6">
                {application}
              </li>
            ))}
          </ul>
          <Link href="/industries" className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4">
            Explore industries
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-4">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-black/10 p-6">
                <summary className="cursor-pointer font-semibold">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-7 text-black/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ServiceLinks exclude={service.path} />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1100px] px-5 text-center sm:px-8 lg:px-12">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Discuss your {service.name.toLowerCase()} requirements
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-black/70">
            Tell Krishna Infosys about your site, existing
            infrastructure and project objectives.
          </p>
          <div className="mt-8">
            <EnquiryLink label="Contact Krishna Infosys" />
          </div>
        </div>
      </section>
    </main>
  );
}
