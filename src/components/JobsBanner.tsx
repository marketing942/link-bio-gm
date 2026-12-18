import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";
import { group, jobs } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

/** Capa "Trabalhe conosco": azul do grupo, foto da equipe ao fundo e o símbolo. */
export function JobsBanner() {
  return (
    <TrackedLink
      href={jobs.href}
      event={jobs.event}
      aria-label={`${jobs.title} ${jobs.highlight}: ${jobs.cta}`}
      className="group relative isolate block overflow-hidden rounded-3xl bg-[#030a1f] shadow-[0_18px_40px_-14px_rgba(0,0,0,.7)] ring-1 ring-white/15 transition duration-200 hover:ring-[#fbbf2a]/70 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <Image
        src={jobs.photo}
        alt=""
        fill
        preload
        quality={90}
        sizes="(min-width: 768px) 1000px, 150vw"
        className="-z-20 object-cover opacity-30 transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#030a1f] via-[#030a1f]/85 to-[#030a1f]/55" />
      {/* Símbolo do grupo em vetor: nítido em qualquer tela. */}
      <Image
        src={group.symbol}
        alt=""
        width={3000}
        height={3000}
        unoptimized
        className="pointer-events-none absolute right-4 top-1/2 -z-10 h-[70%] w-auto -translate-y-1/2 opacity-[0.14] sm:right-8 md:right-14 md:h-[78%]"
      />

      <div className="flex min-h-[250px] flex-col justify-center p-6 sm:min-h-[290px] sm:p-9 md:min-h-[320px] md:p-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#fcd34d]">
          {jobs.eyebrow}
        </p>
        <p className="mt-3 text-[36px] font-semibold leading-[1.05] sm:text-[46px] md:text-[56px]">
          {jobs.title} <span className="block text-[#fbbf2a] sm:inline">{jobs.highlight}</span>
        </p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#fcd34d] to-[#f0a818] px-5 py-3 text-sm font-semibold text-[#1a1408] shadow-[0_8px_22px_-8px_rgba(251,191,42,.8)] transition group-hover:brightness-110">
          {jobs.cta}
          <FaArrowRight aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}
