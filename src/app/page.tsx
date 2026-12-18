import Image from "next/image";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { CompaniesStrip } from "@/components/CompaniesStrip";
import { JobsBanner } from "@/components/JobsBanner";
import { PhotoBanner } from "@/components/PhotoBanner";
import { TrackedLink } from "@/components/TrackedLink";
import { banners, footerSocials, group } from "@/data/links";

const icons = { instagram: FaInstagram, linkedin: FaLinkedinIn };

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Navbar: só a logo completa, em vetor, sobre o azul da marca */}
      <header className="border-b border-[#e7a000]/60 bg-[radial-gradient(120%_240%_at_0%_0%,#2e82ff_0%,#1c4a9c_45%,#112f6b_100%)] px-4 py-4 sm:py-5">
        <h1 className="mx-auto w-[min(300px,84vw)] sm:w-[360px]">
          <Image
            src={group.logo.src}
            alt={`${group.name}: educação, tecnologia, inovação`}
            width={group.logo.width}
            height={group.logo.height}
            preload
            unoptimized
            className="h-auto w-full"
          />
        </h1>
      </header>

      <main className="flex-1 bg-[linear-gradient(180deg,#112f6b_0%,#0b2255_45%,#081b40_100%)] px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
        <div className="mx-auto grid w-full max-w-[440px] gap-4 md:max-w-[1000px] md:grid-cols-2 md:gap-5">
          <div className="rise md:col-span-2">
            <JobsBanner />
          </div>

          {banners.map((banner, i) => (
            <div
              key={banner.event}
              className="rise"
              style={{ animationDelay: `${80 + i * 70}ms` }}
            >
              <PhotoBanner banner={banner} preload={i < 2} />
            </div>
          ))}
        </div>
      </main>

      <CompaniesStrip />

      <footer className="bg-[#061330] px-4 pb-8 pt-8 text-center">
        <nav aria-label="Redes do grupo" className="flex justify-center gap-4">
          {footerSocials.map((link) => {
            const Icon = icons[link.network];
            return (
              <TrackedLink
                key={link.network}
                href={link.href}
                event={`footer_${link.network}`}
                aria-label={link.label}
                title={link.label}
                className="grid size-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/15 transition hover:bg-white hover:text-[#081b40] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <Icon aria-hidden className="size-5" />
              </TrackedLink>
            );
          })}
        </nav>
        <p className="mt-6 text-xs text-white/55">© {group.name} · Todos os direitos reservados</p>
      </footer>
    </div>
  );
}
