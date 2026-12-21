'use client';

import { NaglowekPostu } from './NaglowekPostu';
import { PrzewijakZdjec } from './PrzewijakZdjec';
import { RozwijanyOpis } from './RozwijanyOpis';
import { slajdy_posta, type PostInstagram } from './posty';
import { useTresciAktualnosci } from './tresci';

// Telefon: pionowy feed jak na Instagramie, ale na jasnym tle strony i bez licznika polubień
function KartaPostuMobile({ post }: { post: PostInstagram }) {
  const t = useTresciAktualnosci();
  const opis = post.caption?.trim() ?? '';

  return (
    <article className="overflow-hidden rounded-karta bg-marka-biel shadow-karta-na-bieli">
      <div className="px-4 py-3">
        <NaglowekPostu nazwa={t.nazwaProfilu} znacznik={post.timestamp} />
      </div>
      <div className="bg-zinc-100">
        <PrzewijakZdjec slajdy={slajdy_posta(post)} linkPosta={post.permalink} alt={opis.slice(0, 120) || t.altObrazu} klasyZdjecia="h-auto" />
      </div>
      <div className="px-4 py-4">
        <RozwijanyOpis opis={opis} className="text-[15px] leading-relaxed text-zinc-800" />
        <a href={post.permalink} target="_blank" rel="noopener noreferrer" className="mt-3 block text-[14px] font-medium text-marka-niebieski">
          {t.otworz}
        </a>
      </div>
    </article>
  );
}

export function SekcjaAktualnosciMobile({ posty }: { posty: PostInstagram[] }) {
  return (
    <div className="flex flex-col gap-6">
      {posty.map((post) => (
        <KartaPostuMobile key={post.id} post={post} />
      ))}
    </div>
  );
}
