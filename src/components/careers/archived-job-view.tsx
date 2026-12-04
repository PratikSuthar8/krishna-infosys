import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Clock,
} from "lucide-react";

type ArchivedJobViewProps = {
  role: string;
  reason: "closed" | "expired";
};

export function ArchivedJobView({
  role,
  reason,
}: ArchivedJobViewProps) {
  return (
    <section className="min-h-[65vh] bg-[#f3f1ec] pt-[88px] text-[#171717]">
      <div className="mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-24 xl:px-16">
        <Link
          href="/careers"
          className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-black/50 transition-colors hover:text-[#f56616]"
        >
          <ArrowLeft size={14} />
          Back to careers
        </Link>

        <div className="mx-auto mt-12 max-w-2xl border border-black/10 bg-white p-8 sm:p-12 lg:mt-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#f56616]/15 bg-[#f56616]/5 text-[#f56616]">
            <Briefcase size={27} strokeWidth={1.5} />
          </div>

          <div className="mt-8 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f56616]">
            <Clock size={15} aria-hidden="true" />
            Vacancy closed
          </div>

          <h1 className="mt-5 text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.05em]">
            {role}
          </h1>

          <p className="mt-6 text-base leading-8 text-black/55">
            {reason === "expired"
              ? "The application period for this position has ended."
              : "This position is no longer accepting applications."}
            {" "}Thank you for your interest in Krishna Infosys.
          </p>

          <p className="mt-4 text-sm leading-7 text-black/45">
            Explore our current career opportunities to find
            a role that matches your skills and experience.
          </p>

          <Link
            href="/careers#openings"
            className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f56616] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#171717]"
          >
            View current openings
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
