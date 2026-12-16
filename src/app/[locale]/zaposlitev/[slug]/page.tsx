import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { hreflangZaSluge, localizedSlugUrl } from "@/i18n/urls";
import type { AppLocale } from "@/i18n/urls";
import { LOCALES, SHARE_IMAGE, SITE_NAME, localeByCode } from "@/data/site";
import { notFound } from "next/navigation";
import { Link, getPathname } from "@/i18n/navigation";
import SiteNavbar from "@/components/SiteNavbar";
import SiteFooter from "@/components/SiteFooter";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import {
  OPEN_POSITIONS,
  jezikiOglasa,
  jobBySlug,
  oglasVJeziku,
  slugOglasa,
  vsiSlugiOglasa,
} from "@/data/jobs";
import { LOCATIONS, PHONES_HR } from "@/data/locations";
import { COMPANY } from "@/data/company";
import styles from "@/components/careers/CareersPageContent.module.css";

const BASE = "https://seherezada.net";

/**
 * Vsako odprto mesto dobi svojo stran. Slug pride iz src/data/jobs.ts in je v
 * vsakem prevodu svoj. Napačen par (slovenski slug na angleški strani) vrne
 * 404, enako kot pri objavah na blogu.
 */
export function generateStaticParams() {
  return OPEN_POSITIONS.flatMap(vsiSlugiOglasa).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const tm = await getTranslations({ locale, namespace: "meta" });
  const osnova = jobBySlug(slug);

  if (!osnova || slugOglasa(osnova, locale) !== slug)
    return { title: tm("oglasNiNajden") };
  const job = oglasVJeziku(osnova, locale);
  const jeziki = jezikiOglasa(osnova);
  const slika = job.shareImage ?? SHARE_IMAGE;

  // Kanonični naslov kaže na to stran v tem jeziku, ne na slovensko.
  const url = localizedSlugUrl("/zaposlitev/[slug]", job.slug, locale as AppLocale);

  return {
    title: tm("oglasNaslov", { mesto: job.title }),
    description: job.metaDesc,
    alternates: {
      canonical: url,
      languages: hreflangZaSluge(
        "/zaposlitev/[slug]",
        Object.fromEntries(jeziki.map((j) => [j, slugOglasa(osnova, j)]))
      ),
    },
    // V jeziku brez prevoda je besedilo slovensko. Gost stran lahko odpre,
    // Google pa naj ne vidi več enakih strani.
    robots: jeziki.some((j) => j === locale)
      ? undefined
      : { index: false, follow: true },
    openGraph: {
      title: tm("oglasOgNaslov", { mesto: job.title }),
      description: job.metaDesc,
      url,
      type: "website",
      siteName: SITE_NAME,
      locale: localeByCode(locale).og,
      images: [
        {
          url: slika.src,
          width: slika.width,
          height: slika.height,
          alt: job.shareImage ? job.title : tm("ogSlikaOpis"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: tm("oglasOgNaslov", { mesto: job.title }),
      description: job.metaDesc,
      images: [slika.src],
    },
  };
}

const seznam = (naslov: string, vrstice: string[]) =>
  `<p>${naslov}:</p><ul>${vrstice.map((v) => `<li>${v}</li>`).join("")}</ul>`;

export default async function JobPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  // Drobtine bere Google in jih pokaže pod naslovom v zadetkih.
  const tn = await getTranslations({ locale, namespace: "navigacija" });
  const t = await getTranslations({ locale, namespace: "oglasStran" });

  const osnova = jobBySlug(slug);

  if (!osnova || slugOglasa(osnova, locale) !== slug) notFound();
  const job = oglasVJeziku(osnova, locale);
  const imaPrevod = jezikiOglasa(osnova).some((j) => j === locale);

  // Prekidalnik jezikov sam ne pozna slugov, zato mu povemo prave poti.
  const potiJezikov = Object.fromEntries(
    LOCALES.map((l) => [
      l.code,
      getPathname({
        href: {
          pathname: "/zaposlitev/[slug]",
          params: { slug: slugOglasa(osnova, l.code) },
        },
        locale: l.code,
      }),
    ])
  );

  const loc = LOCATIONS[0];

  // "en" brez dežele bi dal ameriški zapis (January 5, 2027).
  const rok = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(job.validThrough));

  const razdelki: [string, string[]][] = [
    [t("kajBostesDelali"), job.tasks],
    [t("kajPricakujemo"), job.requirements],
    [t("kajPonujamo"), job.perks],
  ];

  /**
   * JobPosting je eden redkih tipov, ki restavraciji prinese pravi rezultat
   * v Googlu — brezplačno oglaševanje v Google for Jobs.
   *
   * Pravila, ki jih ta stran spoštuje:
   *   • en oglas na en naslov (zato ta ločena stran, ne seznam)
   *   • vse, kar je v podatkih, je tudi vidno na strani
   *   • validThrough je obvezen, sicer pretečeni oglasi ostanejo v iskalniku
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    // Google zahteva celoten opis dela, ne samo uvoda — zato tudi seznami.
    description: [
      `<p>${job.desc}</p>`,
      ...razdelki.map(([naslov, vrstice]) => seznam(naslov, vrstice)),
    ].join(""),
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentTypes,
    totalJobOpenings: job.openings,
    hiringOrganization: {
      "@type": "Organization",
      name: "Šeherezada",
      sameAs: BASE,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.street,
        addressLocality: loc.city,
        postalCode: loc.postalCode,
        addressCountry: "SI",
      },
    },
  };

  return (
    <main>
      <BreadcrumbJsonLd
        items={[
          { name: tn("domov"), path: "/" },
          { name: tn("zaposlitev"), path: "/zaposlitev" },
          { name: job.title },
        ]}
      />
      {imaPrevod && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <SiteNavbar activeRoute="zaposlitev" potiJezikov={potiJezikov} />

      <section className={styles.careersSection}>
        <div className={styles.careersContainer}>
          <div className={styles.singleJobView}>
            <nav aria-label={tn("zaposlitev")} className={styles.singleNavRow}>
              <Link href="/zaposlitev" className={styles.backBtn}>
                {t("vsaMesta")}
              </Link>
            </nav>

            <div className={styles.singleHeaderGroup}>
              <span className={styles.jobCategoryBadge}>{job.badge}</span>
              <h1 className={styles.singleJobTitle}>{job.title}</h1>
              {job.pay && (
                <div className={styles.metaPayHighlight}>
                  {t("placilo", { vrednost: job.pay })}
                </div>
              )}
              <span className={styles.singleMetaType}>
                {t("lokacija", { vrednost: job.location })}
              </span>
              <span className={styles.singleMetaType}>
                {t("tipZaposlitve", { vrednost: job.type })}
              </span>
              <span className={styles.jobDeadline}>
                {job.deadlineText ?? (
                  <>
                    {t("veljaDo")}{" "}
                    <time dateTime={job.validThrough}>{rok}</time>
                  </>
                )}
              </span>
            </div>

            <p className={styles.jobDesc}>{job.desc}</p>

            <div className={styles.jobPageActions}>
              <Link
                href={{ pathname: "/zaposlitev", query: { delo: job.slug } }}
                className={styles.btnApply}
              >
                {t("prijaviSe")}
              </Link>
              {PHONES_HR.map((tel) => (
                <a
                  key={tel.e164}
                  href={`tel:${tel.e164}`}
                  className={styles.hrPhoneLink}
                >
                  {tel.display}
                </a>
              ))}
              <a href={`mailto:${COMPANY.email}`} className={styles.hrLink}>
                {COMPANY.email}
              </a>
            </div>

            <div className={styles.cardsGrid}>
              {razdelki.map(([naslov, vrstice]) => (
                <div key={naslov} className={styles.detailCard}>
                  <h2 className={styles.detailCardTitle}>{naslov}</h2>
                  <ul className={styles.jobBulletList}>
                    {vrstice.map((v) => (
                      <li key={v} className={styles.jobBulletItem}>
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
