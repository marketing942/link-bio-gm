"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, type ComponentProps } from "react";
import { withVisitorParams } from "@/lib/tracking";

type Props = ComponentProps<"a"> & { event: string };

/**
 * Link externo da bio:
 * - leva os dados de rastreamento do visitante (fbclid, fbp, sck...) para o destino;
 * - registra o clique no Vercel Analytics.
 */
export function TrackedLink({ event, href, onClick, ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Depois de carregar, o link já mostra o destino completo (vale também para
  // segurar o dedo e copiar o link, ou abrir em nova aba com o botão do meio).
  useEffect(() => {
    if (ref.current && href) ref.current.href = withVisitorParams(href);
  }, [href]);

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(e) => {
        // Garante os dados mais recentes (o cookie do pixel pode ter chegado depois).
        if (href) e.currentTarget.href = withVisitorParams(href);
        track("link_click", { link: event });
        onClick?.(e);
      }}
    />
  );
}
