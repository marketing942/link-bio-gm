import Image from "next/image";
import { companies, group } from "@/data/links";
import { TrackedLink } from "./TrackedLink";

/** "Empresas do grupo", como na página de vagas: aba escura e faixa branca com os logos. */
export function CompaniesStrip() {
  return (
    <section aria-labelledby="empresas-titulo" className="bg-[#081b40]">
      <div className="flex justify-center px-4">
        <h2
          id="empresas-titulo"
          className="rounded-t-2xl border border-b-0 border-white/15 bg-white/10 px-7 py-3.5 text-[11px] uppercase tracking-[0.3em] sm:px-10 sm:py-4 sm:text-sm"
        >
          <span className="font-normal">Empresas</span>{" "}
          <span className="font-semibold">{group.name}</span>
        </h2>
      </div>

      <ul className="flex items-center justify-center gap-12 bg-white px-4 py-5 sm:gap-20 sm:py-6">
        {companies.map((c) => (
          <li key={c.event}>
            <TrackedLink
              href={c.href}
              event={c.event}
              aria-label={c.name}
              className="block rounded-lg transition hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#081b40]"
            >
              {/* arquivo original em alta, sem recompressão */}
              <Image
                src={c.logo}
                alt={c.name}
                width={c.width}
                height={c.height}
                unoptimized
                className="h-[4.5rem] w-auto sm:h-24"
              />
            </TrackedLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
