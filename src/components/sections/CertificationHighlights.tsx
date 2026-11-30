import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { highlights } from "@/data/highlights";
import { pick } from "@/data/types";
import { versionedAsset } from "@/lib/versioned-asset";

/** Certificações em destaque: sempre visíveis, entre a graduação e o acordeão. */
export async function CertificationHighlights() {
  const t = await getTranslations("education.highlights");
  const locale = await getLocale();

  const cards = await Promise.all(
    highlights.map(async (h) => ({
      ...h,
      verified: h.badges.every((b) => b.url),
      badges: await Promise.all(h.badges.map(async (b) => ({ ...b, src: await versionedAsset(b.image) }))),
    })),
  );

  return (
    <div>
      <h3 className="px-5 pb-3 font-mono text-xs text-fg-muted">{t("title")}</h3>
      <ul className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {cards.map((h) => (
          <li key={h.id}>
            <article className="panel panel-hover flex h-full flex-col p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {h.badges.map((b) => (
                    <Image
                      key={b.name}
                      src={b.src}
                      alt={t("badgeAlt", { name: b.name })}
                      width={72}
                      height={72}
                      unoptimized
                      className="size-18 object-contain"
                    />
                  ))}
                </div>
                {h.verified ? (
                  <span className="shrink-0 rounded border border-lime/40 px-1.5 py-0.5 font-mono text-[0.7rem] text-lime">
                    {t("verified")}
                  </span>
                ) : null}
              </div>

              <h4 className="mt-4 font-sans font-semibold wrap-anywhere">{pick(h.title, locale)}</h4>
              <p className="mt-1 text-sm text-fg-muted">
                {h.issuer} · <span className="font-mono">{pick(h.date, locale)}</span>
              </p>

              <ul className="mt-auto space-y-2 pt-4 wrap-anywhere">
                {h.badges.map((b) =>
                  b.url ? (
                    <li key={b.name}>
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-sm text-sm text-cyan underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
                      >
                        {b.label ? t("verifyOne", { label: b.label }) : t("verify")}
                        <span className="sr-only">: {t("newTab", { name: b.name })}</span>
                        <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
                      </a>
                    </li>
                  ) : null,
                )}
              </ul>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
