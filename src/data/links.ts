/**
 * Todo o conteúdo da página fica aqui.
 * Para trocar um texto, link ou foto, edite só este arquivo.
 */

export const group = {
  name: "Grupo Mota",
  description:
    "Trabalhe conosco, Colégio CPPEM, CPPEM Concursos, Unicive Caruaru e LinkedIn: todos os links do Grupo Mota em um só lugar.",
  /** Logo completa em vetor: fica nítida em qualquer tamanho e tela. */
  logo: { src: "/grupo-mota-logo.svg", width: 873, height: 225 },
  symbol: "/grupo-mota-simbolo.svg",
};

/** Rastreamento fixo, aplicado aos sites do grupo (não vai para LinkedIn nem Instagram). */
export const campaignParams: Record<string, string> = {
  utm_source: "ig",
  utm_medium: "social",
  utm_campaign: "bio_grupo_mota",
  utm_content: "link_in_bio",
};

function track(url: string) {
  const u = new URL(url);
  for (const [key, value] of Object.entries(campaignParams)) u.searchParams.set(key, value);
  return u.toString();
}

const sites = {
  vagas: track("https://vagas.cppem.com.br/carreiras"),
  colegio: track("https://colegio.cppem.com.br/"),
  concursos: track("https://cppem.com.br/"),
  unicive: track("https://unicive.cppem.com.br/"),
  linkedin: "https://www.linkedin.com/company/grupomota",
};

/** Banner largo do topo. */
export const jobs = {
  event: "trabalhe_conosco",
  eyebrow: "Carreiras no Grupo Mota",
  title: "Trabalhe",
  highlight: "conosco",
  cta: "Ver vagas abertas",
  href: sites.vagas,
  photo: "/capas/trabalhe-conosco.jpg",
};

export type Banner = {
  /** Nome do clique no Vercel Analytics. */
  event: string;
  /** Cores do card (ver components/PhotoBanner.tsx). */
  theme: "colegio" | "concursos" | "unicive" | "linkedin";
  brand: string;
  eyebrow?: string;
  /** Cada item vira uma linha do título. */
  title: string[];
  cta: string;
  href: string;
  /** Marca mostrada à direita do card. */
  art: { src: string; width: number; height: number };
};

/** Cards abaixo do banner. A ordem aqui é a ordem na página. */
export const banners: Banner[] = [
  {
    event: "colegio_cppem",
    theme: "colegio",
    brand: "Colégio CPPEM",
    // Quando as matrículas fecharem, troque aqui.
    eyebrow: "Matrículas 2027 abertas",
    title: ["Fé, disciplina", "e direcionamento."],
    cta: "Conheça o Colégio",
    href: sites.colegio,
    art: { src: "/empresas/colegio-cppem.png", width: 533, height: 720 },
  },
  {
    event: "cppem_concursos",
    theme: "concursos",
    brand: "CPPEM Concursos",
    eyebrow: "Carreiras policiais",
    title: ["Sua farda começa", "na preparação."],
    cta: "Quero ser aprovado",
    href: sites.concursos,
    art: { src: "/empresas/cppem-concursos.png", width: 783, height: 720 },
  },
  {
    event: "unicive_caruaru",
    theme: "unicive",
    brand: "Unicive Caruaru",
    eyebrow: "Graduação EAD",
    title: ["Seu diploma,", "no seu ritmo."],
    cta: "Ver cursos",
    href: sites.unicive,
    art: { src: "/empresas/unicive-caruaru-branco.png", width: 388, height: 683 },
  },
  {
    event: "linkedin",
    theme: "linkedin",
    brand: "LinkedIn",
    eyebrow: "Grupo Mota",
    title: ["Acompanhe o", "nosso trabalho."],
    cta: "Seguir",
    href: sites.linkedin,
    art: { src: group.symbol, width: 3000, height: 3000 },
  },
];

/** Faixa "Empresas Grupo Mota", como na página de vagas. */
export const companies = [
  {
    event: "empresa_cppem",
    name: "CPPEM Concursos",
    logo: "/empresas/cppem-concursos.png",
    width: 783,
    height: 720,
    href: sites.concursos,
  },
  {
    event: "empresa_colegio",
    name: "Colégio CPPEM",
    logo: "/empresas/colegio-cppem.png",
    width: 533,
    height: 720,
    href: sites.colegio,
  },
  {
    event: "empresa_unicive",
    name: "Unicive Caruaru",
    logo: "/empresas/unicive-caruaru.png",
    width: 388,
    height: 683,
    href: sites.unicive,
  },
];

/** Instagram de cada empresa: só no rodapé. */
export const instagrams = [
  { event: "instagram_cppem", name: "CPPEM Concursos", handle: "cppemconcursos" },
  { event: "instagram_colegio", name: "Colégio CPPEM", handle: "colegiocppem" },
  { event: "instagram_unicive", name: "Unicive Caruaru", handle: "unicive.caruaru" },
].map((i) => ({ ...i, href: `https://www.instagram.com/${i.handle}/` }));
