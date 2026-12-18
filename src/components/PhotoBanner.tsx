import Image from "next/image";
import { FaArrowRight, FaLinkedinIn } from "react-icons/fa6";
import type { Banner } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

const themes: Record<Banner["theme"], Record<"card" | "eyebrow" | "brand" | "title" | "cta", string>> = {
  /** Papel claro com azul-marinho e amarelo, como o site do Colégio. */
  colegio: {
    card: "bg-[linear-gradient(120deg,#f7f4ec_0%,#e9eef8_100%)] ring-[#f2b705]/70 hover:ring-[#f2b705]",
    eyebrow: "rounded-full bg-[#f6b90f] px-2.5 py-1 text-[#0b1e4a]",
    brand: "text-[#0b1e4a]",
    title: "text-[#0b1e4a]",
    cta: "bg-[#0b1e4a] text-[#ffd257]",
  },
  /** Preto com dourado, a identidade do CPPEM. */
  concursos: {
    card: "bg-[#0d0c0b] ring-[#c9a86a]/50 hover:ring-[#c9a86a]",
    eyebrow: "text-[#d8b878]",
    brand: "text-[#f0d391]",
    title: "text-white",
    cta: "bg-gradient-to-b from-[#f0d391] to-[#c9a35b] text-[#1a1408]",
  },
  /** Verde e amarelo da Unicive. */
  unicive: {
    card: "bg-[linear-gradient(120deg,#004d3c_0%,#006652_100%)] ring-[#ffc670]/50 hover:ring-[#ffc670]",
    eyebrow: "text-[#ffc670]",
    brand: "text-white",
    title: "text-white",
    cta: "bg-[#ffc670] text-[#00362b]",
  },
  linkedin: {
    card: "bg-[linear-gradient(120deg,#0a66c2_0%,#084b90_100%)] ring-white/25 hover:ring-white/70",
    eyebrow: "text-white/80",
    brand: "text-white",
    title: "text-white",
    cta: "bg-white text-[#0a66c2]",
  },
};

/** Card com o texto à esquerda e a marca à direita. */
export function PhotoBanner({ banner, preload = false }: { banner: Banner; preload?: boolean }) {
  const t = themes[banner.theme];

  return (
    <TrackedLink
      href={banner.href}
      event={banner.event}
      aria-label={`${banner.brand}: ${banner.title.join(" ")} ${banner.cta}`}
      className={`group relative block h-[250px] overflow-hidden rounded-3xl shadow-[0_18px_40px_-14px_rgba(0,0,0,.7)] ring-1 transition duration-200 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:h-[280px] ${t.card}`}
    >
      {/* a marca, inteira e sem recompressão, sobre um brilho suave */}
      <div className="absolute inset-y-0 right-0 flex w-[38%] items-center justify-center pr-3 sm:pr-5">
        <span className="absolute aspect-square w-[130%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.16),transparent)]" />
        <Image
          src={banner.art.src}
          alt=""
          width={banner.art.width}
          height={banner.art.height}
          preload={preload}
          unoptimized
          className="relative max-h-[62%] w-full max-w-[150px] object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,.3)] transition duration-500 group-hover:scale-[1.05]"
        />
      </div>

      <div className="relative flex h-full max-w-[66%] flex-col items-start justify-center p-5 sm:p-7">
        <p className={`flex items-center gap-2 text-[15.5px] font-bold uppercase leading-tight min-[390px]:text-[17px] sm:text-[21px] ${t.brand}`}>
          {banner.theme === "linkedin" && <FaLinkedinIn aria-hidden className="size-6 shrink-0" />}
          {banner.brand}
        </p>
        {banner.eyebrow && (
          <p className={`mt-2 text-[9.5px] font-semibold uppercase tracking-[0.12em] sm:text-[11px] ${t.eyebrow}`}>
            {banner.eyebrow}
          </p>
        )}
        <p className={`mt-2.5 text-[18px] font-semibold leading-[1.12] tracking-tight min-[390px]:text-[20px] sm:text-[25px] ${t.title}`}>
          {banner.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <span
          className={`mt-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide transition group-hover:brightness-110 sm:text-[13px] ${t.cta}`}
        >
          {banner.cta}
          <FaArrowRight aria-hidden className="size-3" />
        </span>
      </div>
    </TrackedLink>
  );
}
