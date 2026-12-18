/**
 * Repasse dos dados de rastreamento do visitante para os links da bio.
 *
 * Os parâmetros fixos da campanha já vêm no href (ver campaignParams em data/links.ts).
 * Aqui entram os de cada pessoa, lidos no navegador dela:
 * - os que vieram na URL da bio (o Instagram coloca o fbclid; ferramentas de
 *   rastreio colocam sck, external_id, name, email etc.);
 * - os cookies do Meta (_fbp e _fbc), quando o pixel estiver na página.
 * Se a bio for aberta com UTMs próprias (de um Story, por exemplo), elas valem
 * no lugar das fixas.
 */

/** Parâmetros de clique e de visitante repassados como vieram. */
const PASS_THROUGH = [
  "sck",
  "fbclid",
  "fbp",
  "fbc",
  "gclid",
  "gbraid",
  "wbraid",
  "ttclid",
  "external_id",
  "name",
  "phone",
  "email",
  "ip",
];

/** Parâmetros fixos que a URL da bio pode sobrescrever. */
const OVERRIDABLE = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "src",
];

function readCookie(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

/** Devolve o href com os dados deste visitante. Fora do navegador, devolve o href como está. */
export function withVisitorParams(href: string) {
  if (typeof window === "undefined") return href;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }

  const incoming = new URLSearchParams(window.location.search);
  for (const key of [...OVERRIDABLE, ...PASS_THROUGH]) {
    const value = incoming.get(key);
    if (value) url.searchParams.set(key, value);
  }

  // Cookies do pixel do Meta, se existirem e a URL não tiver trazido.
  if (!url.searchParams.has("fbp")) {
    const fbp = readCookie("_fbp");
    if (fbp) url.searchParams.set("fbp", fbp);
  }
  if (!url.searchParams.has("fbc")) {
    const fbc = readCookie("_fbc");
    if (fbc) url.searchParams.set("fbc", fbc);
  }

  return url.toString();
}
