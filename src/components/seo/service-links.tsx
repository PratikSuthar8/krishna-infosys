import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceLandings } from "@/data/service-landings";

export function ServiceLinks({
  domain,
  exclude,
}: {
  domain?: string;
  exclude?: string;
}) {
  const services = Object.values(serviceLandings).filter(
    (service) =>
      (!domain || service.domain === domain) &&
      service.path !== exclude
  );

  if (!services.length) return null;

  return (
    <section className="border-t border-black/10 bg-[#f3f1ec] py-16 lg:py-24">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#c54b0b]">
          Krishna Infosys
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-[#171717] md:text-4xl">
          {domain ? "Explore specialist services" : "Specialist ELV services in Ahmedabad"}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.path}
              href={service.path}
              className="rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-[#f56616]"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-[#171717]">
                  {service.name}
                </h3>
                <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-[#f56616]" />
              </div>
              <p className="mt-3 text-sm leading-7 text-black/70">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
