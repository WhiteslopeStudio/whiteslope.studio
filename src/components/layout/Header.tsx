'use client'

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
} from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { MenuKapsula } from '@/domeny/naglowek/MenuKapsula';
import { budowanie_adresu, rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { MenuOferty } from '@/domeny/naglowek/MenuOferty';
import { MenuMobilne } from '@/domeny/naglowek/MenuMobilne';
import { PrawaStronaMenu } from '@/domeny/naglowek/PrawaStronaMenu';
import { PasekInformacyjny } from '@/domeny/naglowek/PasekInformacyjny';
import { OknoDarmowegoProjektu } from '@/domeny/hero/OknoDarmowegoProjektu';
import { useTresciNaglowka } from '@/domeny/naglowek/tresci';
import { ZnakStrzalki } from '@/wspolne/ui/ZnakStrzalki';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { StatusStudia } from "@/domeny/naglowek/StatusStudia";
import { HOMEPAGE_MENU_ITEMS, SUBPAGES_MENU_ITEMS, APP_CONFIG, MAIN_SERVICES } from '@/lib/constants';
import { otwieranie_menu_planera } from '@/domeny/planer/menuPlanera';
import { useMobileDetection } from '@/utils/hooks';
import { useSearchEngine } from '@/utils/hooks/useSearchEngine';



export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Pasek informacyjny na telefonie: po zamknięciu nie wraca do końca sesji przeglądarki
  const [pasekZamkniety, setPasekZamkniety] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isOffersDropdownOpen, setIsOffersDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const offersDropdownRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const tresciNaglowka = useTresciNaglowka();
  useEffect(() => {
    try {
      if (sessionStorage.getItem('ws-pasek-zamkniety') === '1') setPasekZamkniety(true);
    } catch {
      // brak dostępu do pamięci przeglądarki: pasek po prostu pokazujemy
    }
  }, []);
  const zamykanie_paska = () => {
    setPasekZamkniety(true);
    try {
      sessionStorage.setItem('ws-pasek-zamkniety', '1');
    } catch {
      // pamięć niedostępna: pasek zniknie do odświeżenia
    }
  };
  const router = useRouter();
  const pathname = usePathname();
  const { open } = useSearchEngine();
  const isHomepage = budowanie_adresu(pathname, "pl") === "/";
  // Strony, na ktorych hero siega pod header (strona glowna i podstrona stron internetowych).
  // Na stronie planera telefon ma czarny header od samej góry, bez paska informacyjnego, a hamburger otwiera menu planera.
  const naPlanerze = budowanie_adresu(pathname, "pl") === "/planer-marketingowy-2027";
  const hero_pod_headerem = isHomepage || budowanie_adresu(pathname, "pl") === "/pricing/website";
  // Na komputerze, nad takim hero, header jest przezroczysty. Po przewinieciu
  // albo przy otwartym menu oferty dostaje ciemne tlo.
  const przezroczysty_nad_hero = hero_pod_headerem && !isScrolled && !isOffersDropdownOpen;

  const sections = HOMEPAGE_MENU_ITEMS.filter(
    (item) => item.type === "section" && item.href !== "#home"
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
      if (
        offersDropdownRef.current &&
        !offersDropdownRef.current.contains(event.target as Node)
      ) {
        setIsOffersDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Próg przejścia z przezroczystego/rozmytego headera (w hero) na pełny,
      // czarny pasek - dopiero po przewinięciu ok. 75% wysokości ekranu,
      // żeby header był transparentny/rozmyty przez większość hero.
      setIsScrolled(window.scrollY > window.innerHeight * 0.75);

      if (!isHomepage) return;

      const sectionIds = sections.map((item) => item.href.substring(1));
      let current = "home";
      const scrollPosition = window.scrollY + 150;

      sectionIds.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            current = section;
          }
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Wysokość paska zmienia się przy zmianie szerokości ekranu (1 albo 2 linie tekstu)
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomepage, sections]);

  const isOnServicePage =
    pathname.startsWith("/pricing/") && pathname !== "/pricing";

  const getActiveState = (item: any) => {
    if (item.type === "section") {
      return activeSection === item.href.substring(1);
    } else {
      return pathname === item.href;
    }
  };

  const handleMenuClick = (href: string, type: string) => {
    setIsMenuOpen(false);
    setIsDropdownOpen(false);
    setIsOffersDropdownOpen(false);

    if (type === "section") {
      if (isHomepage) {
        const element = document.getElementById(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else {
        router.push("/" + href);
      }
    } else {
      router.push(href);
    }
  };

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!isHomepage) {
      router.push(budowanie_adresu("/", rozpoznawanie_jezyka(pathname)));
    }
  };

  return (
    <>
      {/* ref owijamy cały obszar headera + mega menu żeby clickOutside działał */}
      <div ref={offersDropdownRef}>
        <motion.header
          // Wariant mobilny vs desktopowy rozstrzyga CSS (breakpoint md), a nie JS.
          // Dzięki temu przy pierwszym renderze na telefonie nie miga wersja desktopowa,
          // która wcześniej pokazywała się do czasu wykonania efektu useMobileDetection.
          // Pasek na cala szerokosc. Na komputerze nad hero jest przezroczysty.
          className={`fixed top-0 left-0 right-0 z-[50] border-b transition-[background-color,border-color,box-shadow] duration-300 ${
            naPlanerze
              ? "bg-black border-white/10"
              : isScrolled
              ? "bg-black backdrop-blur-xl border-white/10 shadow-lg"
              : przezroczysty_nad_hero
                ? "bg-transparent border-transparent"
                : "bg-transparent border-transparent md:bg-black md:backdrop-blur-xl md:border-white/5"
          }`}
        >
          {/* Na mobile, dopóki nie przewinięto strony (jesteśmy w hero), zamiast
              pełnego czarnego paska dajemy tylko rozmycie, które gaśnie w dół -
              żeby wideo w tle hero było widoczne pod headerem. */}
          {!isScrolled && !naPlanerze && (
            <>
              <div
                className="absolute inset-0 z-0 pointer-events-none md:hidden"
                style={{
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  maskImage: 'linear-gradient(to bottom, black 0%, black 55%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 55%, transparent 100%)',
                }}
              />
              {/* Dodatkowe przyciemnienie gradientowe od góry - dla czytelności tekstu na jasnym wideo */}
              <div
                className="absolute inset-0 z-0 pointer-events-none md:hidden"
                style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.45) 60%, transparent 100%)' }}
              />
            </>
          )}

          {/* Lekki cien od gory, zeby biale menu bylo czytelne takze na jasnym kadrze hero */}
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 z-0 hidden h-[150%] bg-linear-to-b from-black/60 to-transparent pointer-events-none transition-opacity duration-300 md:block ${przezroczysty_nad_hero ? "opacity-100" : "opacity-0"}`}
          />

          {!pasekZamkniety && !naPlanerze && <PasekInformacyjny zamykanie={zamykanie_paska} />}

          {/* Niższy pasek na mobile (py-2.5). Marginesy boczne takie same jak w hero. */}
          <div className="relative z-10 w-full px-4 py-2.5 md:px-10 md:py-3">
            <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex min-w-0 items-center gap-4">
                {/* Logo */}
                <motion.div
                  className="cursor-pointer relative shrink-0 group transition-transform duration-300 hover:scale-105"
                  onClick={handleHomeClick}
                  onMouseEnter={() => setIsLogoHovered(true)}
                  onMouseLeave={() => setIsLogoHovered(false)}
                >
                  <Image
                    src="/_resources/logoWhiteSlopeBlue.webp"
                    alt="WhiteSlope Studio"
                    width={916}
                    height={117}
                    priority
                    sizes="160px"
                    className="h-5 w-auto object-contain relative z-10 transition-all duration-300 group-hover:brightness-125"
                  />
                </motion.div>
                <div className="hidden min-[1600px]:block"><StatusStudia /></div>
              </div>

              {/* Desktop Menu - ukrywane CSS-em, nie JS-em (brak migotania na starcie) */}
              <div className="hidden md:contents">
                <MenuKapsula
                  ofertaOtwarta={isOffersDropdownOpen}
                  naStronieUslugi={isOnServicePage}
                  otwieranieOferty={() => setIsOffersDropdownOpen(true)}
                  zamykanieOferty={() => setIsOffersDropdownOpen(false)}
                />
                <PrawaStronaMenu otwieranieSzukania={open} />
              </div>

              {/* Mobile: przycisk rozmowy i menu obok siebie */}
              <div className="flex shrink-0 items-center gap-0.5 md:hidden">
              {naPlanerze ? (
                <LinkJezykowy
                  href="/"
                  aria-label={tresciNaglowka.menu.start}
                  className="flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/30 px-2.5 text-[12px] font-medium leading-none text-white active:scale-95 transition-transform"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                    <path d="M4 11.5 12 5l8 6.5" />
                    <path d="M6.5 10v9h11v-9" />
                  </svg>
                  {tresciNaglowka.menu.start}
                </LinkJezykowy>
              ) : (
                <LinkJezykowy
                  href="/contact"
                  className="flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#3561ff] px-2.5 text-[12px] font-medium leading-none text-white active:scale-95 transition-transform"
                >
                  {tresciNaglowka.wycena}
                  <ZnakStrzalki className="h-3 w-3" />
                </LinkJezykowy>
              )}
              {(
                <button
                  className="md:hidden -mr-1.5 p-2 text-white hover:cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                  onClick={() => (naPlanerze ? otwieranie_menu_planera() : setIsMenuOpen(!isMenuOpen))}
                  aria-label={naPlanerze ? "Otwórz menu planera" : isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
                >
                  <AnimatePresence mode="wait">
                    {isMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="w-6 h-6" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="w-6 h-6" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              )}
              </div>
            </div>
          </div>
        </motion.header>

        {/* Rozwijana oferta - poza motion.header, tuz pod headerem */}
        <MenuOferty
          otwarte={isOffersDropdownOpen && !isMobile}
          otwieranie={() => setIsOffersDropdownOpen(true)}
          zamykanie={() => setIsOffersDropdownOpen(false)}
        />
      </div>

      <OknoDarmowegoProjektu />

      {/* MOBILE MENU (osobny komponent, ten sam styl co menu na komputerze) */}
      <MenuMobilne
        otwarte={isMenuOpen && isMobile}
        zamykanie={() => setIsMenuOpen(false)}
        naStronieUslugi={isOnServicePage}
        otwieranieSzukania={open}
      />
    </>
  );
};
