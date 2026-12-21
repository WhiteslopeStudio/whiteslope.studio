'use client'

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronRight,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';
import { MenuKapsula } from '@/domeny/naglowek/MenuKapsula';
import { budowanie_adresu, dopasowanie_adresu, rozpoznawanie_jezyka } from '@/wspolne/i18n/jezyki';
import { MenuOferty } from '@/domeny/naglowek/MenuOferty';
import { PrawaStronaMenu } from '@/domeny/naglowek/PrawaStronaMenu';
import { StatusStudia } from "@/domeny/naglowek/StatusStudia";
import { HOMEPAGE_MENU_ITEMS, SUBPAGES_MENU_ITEMS, APP_CONFIG, MAIN_SERVICES } from '@/lib/constants';
import { useMobileDetection } from '@/utils/hooks';
import { useSearchEngine } from '@/utils/hooks/useSearchEngine';



// Usługi w rozwijanym menu mobilnym - płaska lista, dokładnie te same pozycje
// co w widgecie wyboru usług w sekcji Hero.
const USLUGI_MOBILE = [
  { label: 'Strony internetowe', href: '/pricing/website' },
  { label: 'Aplikacje SaaS', href: '/pricing/website' },
  { label: 'Poprawki stron', href: '/pricing/optimization' },
  { label: 'SEO', href: '/pricing/seo' },
  { label: 'Automatyzacja AI', href: '/pricing/ai-integration/chatbot' },
  { label: 'Chatbot', href: '/pricing/ai-integration/chatbot' },
  { label: 'Marketing', href: '/pricing/video-marketing' },
  { label: 'UGC', href: '/pricing/video-marketing' },
];

export const Header = () => {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});
  const toggleMenu = (key: string) => {
  setExpandedMenus(prev => ({ ...prev, [key]: !prev[key] }));
};
const [lastClickedItem, setLastClickedItem] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isOffersDropdownOpen, setIsOffersDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const offersDropdownRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobileDetection();
  const router = useRouter();
  const pathname = usePathname();
  const { open } = useSearchEngine();
  const isHomepage = budowanie_adresu(pathname, "pl") === "/";
  // Strony, na ktorych hero siega pod header (strona glowna i podstrona stron internetowych).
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
            isScrolled
              ? "bg-black backdrop-blur-xl border-white/10 shadow-lg"
              : przezroczysty_nad_hero
                ? "bg-transparent border-transparent"
                : "bg-transparent border-transparent md:bg-black md:backdrop-blur-xl md:border-white/5"
          }`}
        >
          {/* Na mobile, dopóki nie przewinięto strony (jesteśmy w hero), zamiast
              pełnego czarnego paska dajemy tylko rozmycie, które gaśnie w dół -
              żeby wideo w tle hero było widoczne pod headerem. */}
          {!isScrolled && (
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

          {/* Niższy pasek na mobile (py-2.5). Marginesy boczne takie same jak w hero. */}
          <div className="relative z-10 mx-auto w-full max-w-[1640px] px-6 py-2.5 md:px-12 md:py-3">
            <div className="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3">
              <div className="flex items-center gap-4">
                {/* Logo */}
                <motion.div
                  className="cursor-pointer relative overflow-hidden group transition-transform duration-300 hover:scale-105"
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
                <StatusStudia />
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

              {/* Mobile Menu Button - również sterowany CSS-em */}
              {(
                <button
                  className="md:hidden p-2 text-white hover:cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
                >
                  <AnimatePresence mode="wait">
                    {isMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="w-6 h-6" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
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
        </motion.header>

        {/* Rozwijana oferta - poza motion.header, tuz pod headerem */}
        <MenuOferty
          otwarte={isOffersDropdownOpen && !isMobile}
          otwieranie={() => setIsOffersDropdownOpen(true)}
          zamykanie={() => setIsOffersDropdownOpen(false)}
        />
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex"
          >
            {/* Tło na cały ekran - Menu z pełną szerokością */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0 h-full w-full bg-white shadow-2xl overflow-y-auto flex flex-col"
            >
              {/* Pasek górny z napisem Menu i przyciskiem zamykania */}
              <div className="flex justify-between items-center px-6 py-5 border-b border-zinc-100 shrink-0">
                <span className="text-[18px] font-bold text-zinc-950 tracking-tight">
                  Menu
                </span>
                <button 
                  onClick={() => setIsMenuOpen(false)} 
                  className="p-1 text-zinc-500 hover:text-zinc-950 transition-colors"
                >
                  <X className="w-7 h-7" strokeWidth={1.5} />
                </button>
              </div>

              {/* GŁÓWNA LISTA */}
              <div className="flex flex-col px-0 py-2">
                
                {/* 1. Strona główna */}
                <button
                  onClick={() => { setIsMenuOpen(false); setLastClickedItem('Strona główna'); router.push("/"); }}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${pathname === "/" ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Strona główna
                </button>

                {/* 2. Realizacje */}
                <button
                  onClick={() => { setIsMenuOpen(false); setLastClickedItem('Case studies'); router.push("/projects"); }}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${pathname === "/projects" ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Realizacje
                </button>

                {/* 3. OFERTA (Rozwijana) */}
                <button
                  onClick={() => toggleMenu('oferta')}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${pathname.startsWith('/pricing/website') || pathname.startsWith('/saas') || pathname.startsWith('/fixes') || pathname.startsWith('/erp') || pathname.startsWith('/seo') || pathname.startsWith('/pricing/ai-integration/chatbot') || pathname.startsWith('/pricing/video-marketing') ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Oferta
                  <ChevronRight className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${expandedMenus['oferta'] ? 'rotate-90' : ''}`} />
                </button>

                {/* WNĘTRZE OFERTY */}
                {/* Zmiana height:"auto" -> maxHeight: liczba - framer-motion animujac do "auto"
                    musi na kazdej klatce mierzyc realna wysokosc (wymuszony synchroniczny layout),
                    co pokazal profiler jako realny koszt watku glownego. maxHeight z gory znanej
                    wartosci nie wymaga mierzenia - ten sam efekt wizualny, bez kosztu pomiaru. */}
                <AnimatePresence>
                  {expandedMenus['oferta'] && (
                    <motion.div
                      initial={{ maxHeight: 0, opacity: 0 }}
                      animate={{ maxHeight: 700, opacity: 1 }}
                      exit={{ maxHeight: 0, opacity: 0 }}
                      className="overflow-hidden bg-zinc-50/50"
                    >
                      {/* Płaska lista usług - te same pozycje co w widgecie wyboru usług
                          w Hero. Bez podziału na trzy działy, bo usług jest już mniej. */}
                      {USLUGI_MOBILE.map((item) => {
                        const isActive = lastClickedItem === item.label;

                        return (
                          <button
                            key={item.label}
                            onClick={() => {
                              setLastClickedItem(item.label);
                              setIsMenuOpen(false);
                              router.push(dopasowanie_adresu(item.href, rozpoznawanie_jezyka(pathname)));
                            }}
                            className={`block w-full text-left pl-10 pr-6 py-3.5 border-b border-zinc-200/50 text-[15px] active:bg-zinc-100 transition-colors ${
                              isActive ? 'text-[#0057ff] font-semibold' : 'text-zinc-700'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 4. Cennik */}
                <button
                  onClick={() => { setIsMenuOpen(false); setLastClickedItem('Cennik'); router.push("/pricing"); }}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${pathname === "/pricing" ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Cennik
                </button>

                {/* 5. Aktualności */}
                <button
                  onClick={() => { setIsMenuOpen(false); setLastClickedItem('Aktualności'); router.push("/blog"); }}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${pathname === "/blog" ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Aktualności
                </button>

                {/* 6. Kontakt */}
                <button
                  onClick={() => { setIsMenuOpen(false); setLastClickedItem('Kontakt'); router.push(dopasowanie_adresu("/contact", rozpoznawanie_jezyka(pathname))); }}
                  className={`flex items-center justify-between w-full text-left px-6 py-4 border-b border-zinc-100 bg-white font-medium active:bg-zinc-50 transition-colors ${budowanie_adresu(pathname, "pl") === "/contact" ? "text-[#0057ff]" : "text-zinc-950"}`}
                >
                  Kontakt
                </button>

                {/* Ikonki społecznościowe */}
                <div className="flex justify-center gap-5 pt-8 pb-4">
                  <a href="https://www.youtube.com/@WhiteslopeStudio" target="_blank" rel="noopener noreferrer" aria-label="Whiteslope Studio na YouTube" className="p-2.5 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all duration-300 active:scale-95">
                    <Youtube className="w-5 h-5 text-zinc-700" />
                  </a>
                  <a href="https://www.instagram.com/whiteslopestudio/" target="_blank" rel="noopener noreferrer" aria-label="Whiteslope Studio na Instagramie" className="p-2.5 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all duration-300 active:scale-95">
                    <Instagram className="w-5 h-5 text-zinc-700" />
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=61583927894860&locale=pl_PL" target="_blank" rel="noopener noreferrer" aria-label="Whiteslope Studio na Facebooku" className="p-2.5 bg-zinc-100 rounded-full hover:bg-zinc-200 transition-all duration-300 active:scale-95">
                    <Facebook className="w-5 h-5 text-zinc-700" />
                  </a>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
