'use client';

import React from 'react';

export default function BlogSeoSection() {
  return (
    <section className="w-full max-w-[1640px] mx-auto px-[24px] mt-[100px]">
      <div className="bg-white p-[40px] md:p-[64px] ">
        
        {/* Kontener ograniczający szerokość tekstu dla czytelności */}
        <div className="max-w-[1640px] mx-auto prose prose-zinc prose-p:text-zinc-500 prose-headings:text-zinc-900 prose-h2:text-[24px] prose-h2:mb-[16px] prose-p:text-[14px] prose-p:leading-[1.7] prose-li:text-[14px] prose-li:text-zinc-500">
          
          <h2 className="font-bold tracking-tight">
            Aktualności Whiteslope Studio: co tu znajdziesz?
          </h2>
          <p>
            Pokazujemy tu to, co dzieje się w studiu: nowe strony internetowe dla lokalnych firm, sesje zdjęciowe i produkcje wideo, relacje z wydarzeń oraz twórców, którzy dołączają do zespołu. Posty pobieramy z naszego profilu na Instagramie, więc zawsze widzisz najnowsze.
          </p>

          <h2 className="font-bold tracking-tight mt-[40px]">
            Z czego składają się nasze aktualności?
          </h2>
          <ul className="list-disc pl-[20px] space-y-[8px] mt-[16px]">
            <li>
              <strong>Nowe realizacje</strong> - strony internetowe, identyfikacje wizualne i sesje zdjęciowe dla firm z Białegostoku i okolic.
            </li>
            <li>
              <strong>Zespół</strong> - twórcy UGC i content creatorzy, z którymi pracujemy, razem z linkami do ich profili.
            </li>
            <li>
              <strong>Wydarzenia</strong> - relacje wideo i fotorelacje, które oddają klimat spotkania.
            </li>
            <li>
              <strong>Promocje</strong> - aktualne okazje i kody rabatowe na nowe strony internetowe.
            </li>
          </ul>

          <h2 className="font-bold tracking-tight mt-[40px]">
            Chcesz być w następnych aktualnościach?
          </h2>
          <p>
            Napisz do nas. Wycenę dostaniesz do 48 godzin, a za stronę internetową płacisz dopiero po realizacji.
          </p>
        </div>

      </div>
    </section>
  );
}