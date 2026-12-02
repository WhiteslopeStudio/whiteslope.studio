'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { FAQ_DATA } from '@/lib/data';

// ==========================================
// ❓ SEKCJA FAQ (Wersja Split 50/50 Premium)
// ==========================================
export const FAQSection = ({
  pytania = FAQ_DATA,
}: {
  pytania?: { id: string; question: string; answer: string }[];
}) => {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems(prevOpenItems => {
      const newOpenItems = new Set(prevOpenItems);
      if (newOpenItems.has(id)) {
        newOpenItems.delete(id);
      } else {
        newOpenItems.add(id);
      }
      return newOpenItems;
    });
  };

  return (
    <section id="faq" className="w-full bg-black py-[80px] md:py-[120px] border-t border-white/10">
      <div className="w-full max-w-[1640px] mx-auto px-6 md:px-12">
        
        {/* Grid 50/50 na desktopie */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-[48px] lg:gap-[80px] items-start">
          
          

          {/* LEWA STRONA: nagłówek, krótki opis i przycisk (przyklejone przy przewijaniu listy) */}
          <div className="lg:sticky lg:top-32 flex flex-col items-start">
            <h2 className="hero-mobile-h1 text-[clamp(28px,2.6vw,40px)] text-white tracking-tight leading-[1.25] mb-[16px] text-balance">
              Najczęściej zadawane pytania
            </h2>
            <p className="text-[16px] md:text-[17px] text-zinc-300 leading-[1.5] mb-[28px] max-w-[380px]">
              Sprawdź najczęstsze kwestie związane z procesem, współpracą i wdrożeniami.
            </p>
            <p className="text-[14px] md:text-[15px] text-zinc-300 mb-[16px] font-medium leading-[1.4]">
              Nie znalazłeś odpowiedzi na swoje pytanie?
            </p>
            <a
              href="#BriefHomePage"
              className="inline-flex items-center justify-center rounded-full bg-white text-zinc-950 px-[32px] py-[12px] text-[14px] font-medium transition-transform duration-300 hover:scale-[1.02] active:scale-95 group"
            >
              Porozmawiajmy <ArrowRight className="w-[16px] h-[16px] ml-[8px] transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* PRAWA STRONA: lista pytań */}
          <div className="flex flex-col">
            <div className="space-y-0 border-t border-white/10">
              {pytania.map((item) => {
                const isOpen = openItems.has(item.id);
                
                return (
                  <div key={item.id} className="border-b border-white/10 last:border-b-0">
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-[24px] flex items-center justify-between text-left cursor-pointer group transition-colors duration-300"
                    >
                      <h3 className="hero-mobile-h1 text-[16px] md:text-[18px] text-white leading-[1.3] pr-[24px]">
                        {item.question}
                      </h3>
                      <div className="flex-shrink-0 w-[32px] h-[32px] rounded-full bg-white/10 flex items-center justify-center">
                        <Plus 
                          className={`w-[18px] h-[18px] text-zinc-200 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} 
                          strokeWidth={2.5}
                        />
                      </div>
                    </button>

                    <AnimatePresence mode="wait">
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-[24px] pr-[40px]">
                            <p className="text-[14px] md:text-[15px] text-zinc-300 leading-[1.6]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>


          </div>

        </div>
      </div>
    </section>
  );
};