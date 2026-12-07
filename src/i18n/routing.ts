import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  // Português na raiz ("/") e inglês em "/en". A raiz é o endereço que as pessoas
  // compartilham e o Google vê primeiro, então ela mostra a página, sem redirecionar.
  localePrefix: "as-needed",
  // A raiz mostra sempre português (para pessoas e para o Google); o inglês fica no botão EN.
  localeDetection: false,
});

export type AppLocale = (typeof routing.locales)[number];

/** Caminho da página inicial de cada idioma: "/" para o padrão, "/en" para os outros. */
export function localePath(locale: string): string {
  return locale === routing.defaultLocale ? "/" : `/${locale}`;
}
