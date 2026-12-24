"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { createPortal } from "react-dom";
import Image from "next/image";
import { MENU_ITEMS, MENU_CATEGORIES, MENU_STATS, STUDENT_BON, MenuItem, WOLT_URL } from "./MenuData";
import { useMenuText, useCategoryText } from "@/i18n/menuText";
import styles from "./MenuPageContent.module.css";

// Clean Vector SVG Icons
const SparklesSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

const UtensilsSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
    <path d="M15 2v18" />
    <path d="M5 2v7a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V2" />
    <path d="M8 12v8" />
  </svg>
);

const GraduationCapSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

const LeafSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
);

const SearchSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const LayoutGridSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
);

const RowsSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="7" x="3" y="3" rx="1" />
    <rect width="18" height="7" x="3" y="14" rx="1" />
  </svg>
);

const PlusSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
);

const InfoSvg = ({ size = 15, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const PhoneSvg = ({ size = 16, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ScooterSvg = ({ size = 18, className }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="5.5" cy="17.5" r="3" />
    <circle cx="18.5" cy="17.5" r="3" />
    <path d="M8.5 17.5h7" />
    <path d="M15.5 17.5V7a2 2 0 0 1 2-2h1" />
    <path d="M6 14.5V11a2 2 0 0 1 2-2h5" />
    <path d="M13 5h4v4h-4z" />
  </svg>
);

export default function MenuPageContent() {
  // Besedila so v messages/<jezik>.json pod ključem "meniStran".
  const t = useTranslations("meniStran");

  // Imena in opisi jedi ostanejo v MenuData.ts (to je PDF); prevod se vzame,
  // kadar obstaja. Prevesti je treba PRED filtriranjem, sicer iskanje ne bi
  // našlo jedi, ki jo gost vtipka v svojem jeziku.
  const prevediJed = useMenuText();
  const prevediKategorijo = useCategoryText();

  const doplacilo = `${STUDENT_BON.surcharge.toFixed(2).replace(".", ",")} €`;

  // Cene v besedilu o falaflu pridejo iz MENU_ITEMS (7, 8, 9 = številke s
  // table), da se ob spremembi cene popravi samo MenuData.ts.
  const cenaJedi = (id: number) => {
    const cena = MENU_ITEMS.find((i) => i.id === id)!.price;
    return `${Number.isInteger(cena) ? cena : cena.toFixed(2).replace(".", ",")} €`;
  };
  const uvodSkupine = (id: string) =>
    id === "falafel" && menuType === "regular" ? (
      <div className={styles.categoryIntro}>
        <h3 className={styles.categoryIntroTitle}>{t("falafelNaslov")}</h3>
        <p className={styles.categoryIntroText}>
          {t("falafelOpis", {
            cena: cenaJedi(7),
            cenaXl: cenaJedi(8),
            cenaKroznik: cenaJedi(9),
            doplacilo,
          })}
        </p>
      </div>
    ) : null;

  const [menuType, setMenuType] = useState<"regular" | "student" | "vegi">("regular");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("grid");

  /**
   * Jedi razvrščene po kategorijah, v vrstnem redu iz MENU_CATEGORIES.
   * Prazne skupine izpadejo same, zato ob izbranem filtru ostane ena.
   * Zaporedje hrani globalni vrstni red jedi — od njega je odvisno, katere
   * slike se naložijo prednostno.
   */
  const skupineJedi = () => {
    const zaporedje = new Map(filteredItems.map((it, i) => [it.id, i]));
    return MENU_CATEGORIES.filter((c) => c.id !== "all")
      .map(prevediKategorijo)
      .map((cat) => ({
        id: cat.id,
        label: cat.label,
        jedi: filteredItems.filter((it) => it.category === cat.id),
      }))
      .filter((g) => g.jedi.length > 0)
      .map((g) => ({ ...g, indeks: (it: MenuItem) => zaporedje.get(it.id) ?? 0 }));
  };

  const avatarsTrackRef = useRef<HTMLDivElement>(null);
  const scrollThumbRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  const updateScrollIndicator = () => {
    if (!avatarsTrackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = avatarsTrackRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const isOverflow = maxScroll > 8;
    setCanScroll(isOverflow);

    if (scrollThumbRef.current) {
      if (isOverflow && maxScroll > 0) {
        const trackTotalWidth = 80;
        const visibleRatio = clientWidth / scrollWidth;
        const thumbWidth = Math.max(22, Math.min(60, trackTotalWidth * visibleRatio));
        const maxTravel = trackTotalWidth - thumbWidth;
        const clampedScroll = Math.max(0, Math.min(maxScroll, scrollLeft));
        const progress = clampedScroll / maxScroll;
        const translateX = progress * maxTravel;

        scrollThumbRef.current.style.width = `${thumbWidth}px`;
        scrollThumbRef.current.style.transform = `translate3d(${translateX}px, 0, 0)`;
      } else {
        scrollThumbRef.current.style.transform = "translate3d(0, 0, 0)";
      }
    }
  };

  const handleCategorySelect = (catId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setSelectedCategory(catId);
    const btn = e.currentTarget;
    if (avatarsTrackRef.current) {
      const track = avatarsTrackRef.current;
      const targetScroll = btn.offsetLeft - (track.clientWidth / 2) + (btn.offsetWidth / 2);
      track.scrollTo({
        left: Math.max(0, targetScroll),
        behavior: "smooth",
      });
    }
  };

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [modalDish, setModalDish] = useState<MenuItem | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const typeParam = params.get("type") || params.get("meni");
      if (typeParam === "student" || typeParam === "boni") {
        setMenuType("student");
      } else if (typeParam === "vegi" || typeParam === "vegan") {
        setMenuType("vegi");
      }

      // Default to List view on phones (<= 768px), and Grid view on desktop/tablets
      if (window.innerWidth <= 768) {
        setLayoutMode("list");
      }
    }
    // Guarantee that initial scroll position starts strictly on the left (at the first category)
    if (avatarsTrackRef.current) {
      avatarsTrackRef.current.scrollLeft = 0;
    }
    updateScrollIndicator();
    window.addEventListener("resize", updateScrollIndicator);
    return () => window.removeEventListener("resize", updateScrollIndicator);
  }, [menuType]);

  // Povezava /meni#falafel: na telefonu se postavitev po nalaganju zamenja iz
  // mreže v seznam. Kartice se pri tem krčijo še kake četrt sekunde, zato skok
  // brskalnika zgreši razdelek — naslov ostane pod navigacijo. Dokler se
  // postavitev ne umiri, razdelek držimo na mestu.
  useEffect(() => {
    if (!isMounted) return;
    const id = window.location.hash.slice(1);
    const razdelek = MENU_CATEGORIES.some((c) => c.id === id) ? document.getElementById(id) : null;
    if (!razdelek) return;

    const konec = performance.now() + 500;
    let zahtevek = 0;
    const poravnaj = () => {
      razdelek.scrollIntoView({ behavior: "instant", block: "start" });
      if (performance.now() < konec) zahtevek = requestAnimationFrame(poravnaj);
    };
    poravnaj();
    return () => cancelAnimationFrame(zahtevek);
  }, [isMounted]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (modalDish) {
      document.documentElement.classList.add("modalActive");
      document.body.classList.add("modalActive");
    } else {
      document.documentElement.classList.remove("modalActive");
      document.body.classList.remove("modalActive");
    }
  }, [modalDish]);

  const handleMenuTypeChange = (type: "regular" | "student" | "vegi") => {
    setMenuType(type);
    setSelectedCategory("all");
  };

  /**
   * Jedi, ki ustrezajo iskanju in izbranemu tipu menija — BREZ kategorije.
   *
   * Ločeno zato, ker iz istega seznama izhajata dve stvari: prikazane jedi
   * in števila pod krogci kategorij. Števila morajo povedati, koliko jedi
   * dobiš, ČE klikneš tisti krogec — zato pri njih kategorija ne sme šteti.
   */
  const ustrezneBrezKategorije = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.map(prevediJed).filter((item) => {
      if (query) {
        const najde =
          item.name.toLowerCase().includes(query) ||
          item.desc.toLowerCase().includes(query) ||
          item.categoryLabel.toLowerCase().includes(query);
        if (!najde) return false;
      }
      if (menuType === "student" && !item.student) return false;
      if (menuType === "vegi" && item.diet === null) return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuType, searchQuery]);

  const filteredItems = useMemo(
    () =>
      selectedCategory === "all"
        ? ustrezneBrezKategorije
        : ustrezneBrezKategorije.filter((i) => i.category === selectedCategory),
    [ustrezneBrezKategorije, selectedCategory]
  );

  /**
   * Števila pod krogci. Prej so bila statična — brala so iz celotnega menija
   * in se ob iskanju ali ob preklopu na "Študentski boni" niso spremenila.
   * Krogec je tako lahko obljubljal šest jedi, klik pa jih je pokazal dve.
   */
  const steviloVKategoriji = useMemo(() => {
    const out: Record<string, number> = { all: ustrezneBrezKategorije.length };
    for (const c of MENU_CATEGORIES) {
      if (c.id === "all") continue;
      out[c.id] = ustrezneBrezKategorije.filter((i) => i.category === c.id).length;
    }
    return out;
  }, [ustrezneBrezKategorije]);

  return (
    <div className={styles.menuPageWrapper}>
      <div className={styles.bgGlow} />

      {/* ====================================================================
          HERO HEADER SECTION (100% WIDTH SECTION + 1200PX CENTERED INNER)
          ==================================================================== */}
      <section className={styles.headerSection}>
        <header className={styles.heroHeader}>
          <div className={styles.chapterTagContainer}>
            <span className={styles.tagGhostWatermark}>{t("vodniZnak")}</span>
            <div className={styles.chapterIndexTag}>
              <span className={styles.chapterDash} />
              <span>{t("oznakaPoglavja")}</span>
              <span className={styles.chapterDash} />
            </div>
          </div>

          <h1 className={styles.mainTitle}>{t("naslov")}</h1>

          <p className={styles.subtitle}>
            {t("podnaslov", {
              vseh: MENU_STATS.total,
              naBon: MENU_STATS.student,
              veganskih: MENU_STATS.vegan,
              doplacilo,
            })}
          </p>

          {/* Sub-tab Bar: Menu Type Switcher */}
          <div className={styles.typeTabsContainer}>
            <button
              type="button"
              onClick={() => handleMenuTypeChange("regular")}
              className={`${styles.typeTabBtn} ${menuType === "regular" ? styles.typeTabBtnActive : ""}`}
            >
              <UtensilsSvg size={16} />
              <span>{t("zavihekVse")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleMenuTypeChange("student")}
              className={`${styles.typeTabBtn} ${menuType === "student" ? styles.typeTabBtnActive : ""}`}
            >
              <GraduationCapSvg size={16} />
              <span>{t("zavihekBoni")}</span>
            </button>

            <button
              type="button"
              onClick={() => handleMenuTypeChange("vegi")}
              className={`${styles.typeTabBtn} ${menuType === "vegi" ? styles.typeTabBtnActive : ""}`}
            >
              <LeafSvg size={16} />
              <span>{t("zavihekVegi")}</span>
            </button>
          </div>

          {/* Search & Layout Mode Controls */}
          <div className={styles.controlsBar}>
            <div className={styles.searchBoxWrapper}>
              <SearchSvg size={16} className={styles.searchIcon} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("iskanje")}
                className={styles.searchInput}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className={styles.clearSearchBtn}
                  aria-label={t("pocistiIskanje")}
                >
                  ✕
                </button>
              )}
            </div>

            <div className={styles.layoutToggleGroup}>
              <button
                type="button"
                onClick={() => setLayoutMode("grid")}
                className={`${styles.layoutBtn} ${layoutMode === "grid" ? styles.layoutBtnActive : ""}`}
                title={t("mrezaNaslov")}
                aria-label={t("mrezaOznaka")}
              >
                <LayoutGridSvg size={17} />
              </button>

              <button
                type="button"
                onClick={() => setLayoutMode("list")}
                className={`${styles.layoutBtn} ${layoutMode === "list" ? styles.layoutBtnActive : ""}`}
                title={t("seznamNaslov")}
                aria-label={t("seznamOznaka")}
              >
                <RowsSvg size={17} />
              </button>
            </div>
          </div>
        </header>
      </section>

      {/* ====================================================================
          MAIN CONTENT AREA (100% WIDTH SECTION + 1200PX CENTERED INNER)
          ==================================================================== */}
      <section className={styles.contentSection}>
        <main className={styles.mainContainer}>
        {/* Student Hero Banner (Shown in Student mode) */}
        {menuType === "student" && (
          <div className={styles.studentHeroBanner}>
            <div className={styles.studentBannerLeft}>
              <div className={styles.studentBannerTag}>
                <GraduationCapSvg size={14} />
                <span>{t("bannerZnacka")}</span>
              </div>
              <h2 className={styles.studentBannerTitle}>{t("bannerNaslov")}</h2>
              <p className={styles.studentBannerDesc}>
                <span className={styles.studentBannerLead}>{t("bannerUvod")}</span>
                <span className={styles.studentBannerItems}>
                  {t.rich("bannerVsebina", { b: (chunks) => <strong>{chunks}</strong> })}
                </span>
              </p>
            </div>

            <div className={styles.studentPriceBox}>
              <div className={styles.studentPriceLabel}>{t("doplaciloOznaka")}</div>
              <div className={styles.studentPriceValue}>{doplacilo}</div>
              <div className={styles.studentPriceSub}>{t("zVeljavnimBonom")}</div>
            </div>
          </div>
        )}

        {/* Story Avatars Category Filter (Clean Dish Photography) */}
        {menuType === "regular" && (
          <div className={styles.storyAvatarsContainer}>
            <div
              ref={avatarsTrackRef}
              onScroll={updateScrollIndicator}
              className={`${styles.storyAvatarsTrack} ${canScroll ? styles.storyAvatarsTrackScrollable : ""}`}
            >
              {MENU_CATEGORIES.map(prevediKategorijo).map((cat) => {
                const isActive = selectedCategory === cat.id;
                const count = steviloVKategoriji[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={(e) => handleCategorySelect(cat.id, e)}
                    className={`${styles.storyAvatarBtn} ${isActive ? styles.storyAvatarBtnActive : ""} ${
                      count === 0 ? styles.storyAvatarBtnEmpty : ""
                    }`}
                    aria-label={t("kategorijaOznaka", { ime: cat.label })}
                  >
                    <div className={styles.storyAvatarRing}>
                      <div className={styles.storyAvatarImgWrap}>
                        <Image
                          src={cat.image}
                          alt={cat.label}
                          width={80}
                          height={80}
                          className={styles.storyAvatarImg}
                        />
                      </div>
                    </div>
                    <span className={styles.storyAvatarLabel}>{cat.shortLabel || cat.label}</span>
                    <span className={styles.storyAvatarCount}>{t("steviloJedi", { stevilo: count })}</span>
                  </button>
                );
              })}
            </div>

            {/* Mini Scroll Progress Indicator Bar - Only shown if scrollable */}
            {canScroll && (
              <div className={styles.storyScrollTrack}>
                <div
                  ref={scrollThumbRef}
                  className={styles.storyScrollThumb}
                />
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            DISHES PRESENTATION: GRID OR LIST
            ================================================================== */}
        {/* Jedi so bile en sam raven seznam, edini <h2> na strani pa je bil
            števec ("Prikazanih 29 jedi"). Imena kategorij so obstajala samo
            kot napis na gumbu za filtriranje, torej nikjer kot naslov —
            čeprav ciljamo prav "kebab Ljubljana", "falafel Ljubljana" in
            "pizza Ljubljana". Zdaj so jedi razvrščene po kategorijah in nad
            vsako skupino stoji pravi <h2>. Filtrirni gumbi ostajajo enaki;
            ob izbrani kategoriji ostane ena skupina z njenim naslovom.
            Odkrito v neodvisni reviziji (6D.2). */}
        {filteredItems.length === 0 ? (
          <div className={styles.emptyState}>
            <h3 className={styles.emptyStateTitle}>{t("niZadetkov")}</h3>
            <p className={styles.emptyStateSub}>{t("niZadetkovOpis")}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setMenuType("regular");
              }}
              className={styles.resetFilterBtn}
            >
              {t("ponastaviFiltre")}
            </button>
          </div>
        ) : layoutMode === "grid" ? (
          /* 1. GRID LAYOUT — razvrščeno po kategorijah, vsaka s svojim <h2> */
          skupineJedi().map((skupina) => (
          <section key={skupina.id} id={skupina.id} className={styles.categorySection}>
            <h2 className={styles.categoryHeading}>{skupina.label}</h2>
            {uvodSkupine(skupina.id)}
            <div className={styles.gridContainer}>
            {skupina.jedi.map((item) => { const i = skupina.indeks(item); return (
              <article key={item.id} className={styles.gridCard}>
                <div className={styles.cardTop}>
                  <div
                    className={styles.imageWrapper}
                    onClick={() => setModalDish(item)}
                    title={t("klikniSestavineAlergeni")}
                  >
                    {/* Prvih šest kartic je vidnih brez drsenja. Če jih
                        brskalnik odloži, gost gleda prazna polja — zato prvo
                        naložimo prednostno, naslednje tri takoj, vse ostale pa
                        šele ob približevanju vidnemu polju. Štiri zato, ker jih
                        je na telefonu vidnih dve, na namizju šest. */}
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={380}
                      height={260}
                      className={styles.dishImage}
                      priority={i === 0}
                      loading={i > 0 && i < 4 ? "eager" : undefined}
                    />

                    {/* Quick Badges on Image */}
                    <div className={styles.imageBadgesRow}>
                      {item.diet && (
                        <span className={styles.vegiBadge}>
                          <LeafSvg size={11} />
                          <span>{item.diet === "vegan" ? t("znackaVegansko") : t("znackaVegetarijansko")}</span>
                        </span>
                      )}
                      {item.student && menuType !== "student" && (
                        <span className={styles.studentBonBadge}>
                          <GraduationCapSvg size={11} />
                          <span>{t("znackaNaBon")}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span className={styles.cardCategory}>{item.categoryLabel}</span>
                  <h3 className={styles.cardTitle} onClick={() => setModalDish(item)}>
                    {item.name}
                  </h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>

                <div className={styles.cardBottom}>
                  {menuType === "student" ? (
                    <div className={styles.studentBonActiveTag}>
                      <span>{t("naStudentskiBon", { doplacilo })}</span>
                    </div>
                  ) : (
                    <div className={styles.priceCol}>
                      <span className={styles.priceAmount}>
                        {item.price.toFixed(2).replace(".", ",")} €
                      </span>
                      {item.priceLarge && (
                        <span className={styles.priceNote}>
                          {t("velika", { cena: `${item.priceLarge.toFixed(2).replace(".", ",")} €` })}
                        </span>
                      )}
                      {item.note && <span className={styles.priceNote}>{item.note}</span>}
                    </div>
                  )}

                  <div className={styles.cardActions}>
                    {WOLT_URL && (
                      <a
                        href={WOLT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardActionBtn}
                        title={t("narociWolt")}
                        aria-label={t("narociWolt")}
                      >
                        <ScooterSvg size={18} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setModalDish(item)}
                      className={styles.cardActionBtn}
                      title="Podrobnosti o jedi (sestavine & alergeni)"
                      aria-label={`Podrobnosti o jedi ${item.name}`}
                    >
                      <InfoSvg size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ); })}
            </div>
          </section>
          ))
        ) : (
          /* 2. LIST / BENTO LAYOUT — ista razvrstitev kot pri mreži */
          skupineJedi().map((skupina) => (
          <section key={skupina.id} id={skupina.id} className={styles.categorySection}>
            <h2 className={styles.categoryHeading}>{skupina.label}</h2>
            {uvodSkupine(skupina.id)}
            <div className={styles.listContainer}>
            {skupina.jedi.map((item) => { const i = skupina.indeks(item); return (
              <article key={item.id} className={styles.listCard}>
                <div className={styles.listLeft}>
                  <div
                    className={styles.listImgWrapper}
                    onClick={() => setModalDish(item)}
                    title={t("klikniSestavine")}
                  >
                    {/* Isto pravilo kot pri mreži: vidno se ne odlaga. */}
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={160}
                      height={160}
                      className={styles.listImg}
                      loading={i < 4 ? "eager" : undefined}
                    />
                  </div>

                  <div className={styles.listMeta}>
                    <div className={styles.listTitleRow}>
                      <h3 className={styles.listTitle} onClick={() => setModalDish(item)}>
                        {item.name}
                      </h3>
                      {item.diet && (
                        <span className={styles.vegiBadge} style={{ padding: "2px 7px", fontSize: "0.68rem" }}>
                          {item.diet === "vegan" ? t("znackaVegansko") : t("znackaVegi")}
                        </span>
                      )}
                      {item.student && menuType !== "student" && (
                        <span className={styles.studentBonBadge} style={{ padding: "2px 7px", fontSize: "0.68rem" }}>
                          {t("znackaBon")}
                        </span>
                      )}
                    </div>

                    <p className={styles.listDesc}>{item.desc}</p>

                    <div className={styles.listPrice}>
                      {menuType === "student"
                        ? t("naBonSDoplacilom", { doplacilo })
                        : `${item.price.toFixed(2).replace(".", ",")} €${
                            item.priceLarge ? ` · velika ${item.priceLarge.toFixed(2).replace(".", ",")} €` : ""
                          }`}
                    </div>
                  </div>
                </div>

                <div className={styles.listRightActions}>
                  {WOLT_URL && (
                    <a
                      href={WOLT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardActionBtn}
                      title={t("narociWolt")}
                      aria-label={t("narociWolt")}
                    >
                      <ScooterSvg size={18} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalDish(item)}
                    className={styles.cardActionBtn}
                    title="Podrobnosti o jedi (sestavine & alergeni)"
                    aria-label={`Podrobnosti o jedi ${item.name}`}
                  >
                    <InfoSvg size={18} />
                  </button>
                </div>
              </article>
            ); })}
            </div>
          </section>
          ))
        )}
      </main>
      </section>

      {/* ====================================================================
          FOOD DETAIL MODAL / POPUP (PORTAL)
          ==================================================================== */}
      {modalDish &&
        isMounted &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            onClick={() => setModalDish(null)}
            onTouchMove={(e) => {
              if (e.target === e.currentTarget) {
                e.preventDefault();
              }
            }}
          >
            <div
              className={styles.modalContainer}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              {/* Modal Header */}
              <div className={styles.modalHeaderRow}>
                <div className={styles.modalDishImgWrapper}>
                  <Image
                    src={modalDish.image}
                    alt={modalDish.name}
                    width={220}
                    height={220}
                    className={styles.modalDishImg}
                  />
                </div>

                <div className={styles.modalTitleMeta}>
                  <span className={styles.modalCategoryBadge}>{modalDish.categoryLabel}</span>
                  <h3 className={styles.modalDishTitle}>{modalDish.name}</h3>
                  <div className={styles.modalPriceRow}>
                    <span className={styles.modalPrice}>
                      {modalDish.price.toFixed(2).replace(".", ",")} €
                    </span>
                    {modalDish.note && <span className={styles.priceNote}>{modalDish.note}</span>}
                    {modalDish.student && (
                      <span className={styles.studentBonBadge} style={{ marginLeft: "0.4rem" }}>
                        {t("studentskiBonZnacka", { doplacilo })}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalDish(null)}
                  className={styles.modalCloseTopBtn}
                  aria-label={t("zapriOkno")}
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className={styles.modalBody}>
                {/* 1. Opis */}
                <div>
                  <h4 className={styles.modalSectionTitle}>{t("opisJedi")}</h4>
                  <p className={styles.modalDescText}>{modalDish.desc}</p>
                </div>

                {/* 2. Sestavine */}
                <div>
                  <h4 className={styles.modalSectionTitle}>{t("sestavine")}</h4>
                  <ul className={styles.ingredientsList}>
                    {modalDish.ingredientsList.map((ingredient, idx) => (
                      <li key={idx} className={styles.ingredientItem}>
                        <span className={styles.ingredientCheck}>✓</span>
                        <span>{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Alergeni */}
                <div>
                  <h4 className={styles.modalSectionTitle}>{t("alergeni")}</h4>
                  {modalDish.allergensList.length > 0 ? (
                    <div className={styles.allergensGrid}>
                      {modalDish.allergensList.map((allergen, idx) => (
                        <span key={idx} className={styles.allergenPill}>
                          <span>•</span>
                          <span>{allergen}</span>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className={styles.modalDescText} style={{ color: "#059669", fontWeight: 700 }}>
                      {t("brezAlergenov")}
                    </p>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => setModalDish(null)}
                  className={styles.modalCloseBtn}
                >
                  {t("zapriOkno")}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
