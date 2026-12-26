'use client';

import { useEffect, useState } from 'react';

// Wspólna logika sekcji Aktualności: wersja na telefon i na komputer korzysta z tych samych danych.
export type PostInstagram = {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
  // Dla karuzel: kolejne zdjęcia i filmy z posta
  children?: { data: { id: string; media_type: 'IMAGE' | 'VIDEO'; media_url: string; thumbnail_url?: string }[] };
};

export const LINK_PROFILU = 'https://www.instagram.com/whiteslopestudio/';
export const LINK_FACEBOOKA = 'https://www.facebook.com/profile.php?id=61583927894860';
export const LINK_YOUTUBE = 'https://www.youtube.com/@WhiteslopeStudio';
// Oficjalny link Google: otwiera narzedzie wyboru ulubionych zrodel (Top Stories, AI Overviews) z naszą stroną.
export const LINK_ULUBIONYCH_GOOGLE = 'https://google.com/preferences/source?q=whiteslope.studio';
export const SYGNET_PROFILU = '/_resources/whiteslope%20studio%20literka%20sygnet.png';
const LIMIT_POBIERANYCH = 24;
const LIMIT_POKAZYWANYCH = 12;
const PROG_DLUGIEGO_OPISU = 120;

// Pokazujemy same posty ze zdjęciem (pojedyncze i karuzele), bez filmów i rolek
export const filtrowanie_postow = (dane: PostInstagram[]) =>
  dane.filter((post) => post.media_type !== 'VIDEO' && Boolean(post.media_url)).slice(0, LIMIT_POKAZYWANYCH);

// Slajd posta: zdjęcie albo film (filmy z karuzeli odtwarzamy w samej karuzeli)
export type SlajdPosta = { typ: 'zdjecie' | 'film'; adres: string; okladka?: string };

// Wszystkie slajdy posta: dla karuzeli kolejne zdjęcia i filmy, dla zwykłego posta jedno zdjęcie
export const slajdy_posta = (post: PostInstagram): SlajdPosta[] => {
  const slajdy = (post.children?.data ?? [])
    .filter((dziecko) => Boolean(dziecko.media_url))
    .map((dziecko): SlajdPosta =>
      dziecko.media_type === 'VIDEO'
        ? { typ: 'film', adres: dziecko.media_url, okladka: dziecko.thumbnail_url }
        : { typ: 'zdjecie', adres: dziecko.media_url },
    );
  return slajdy.length > 0 ? slajdy : [{ typ: 'zdjecie', adres: post.media_url }];
};

// Okładka do kafelków: obraz pierwszego slajdu (gdy zaczyna się filmem, jego miniatura)
export const okladka_posta = (post: PostInstagram): string => {
  const pierwszy = slajdy_posta(post)[0];
  return pierwszy.typ === 'film' ? (pierwszy.okladka ?? post.thumbnail_url ?? post.media_url) : pierwszy.adres;
};

export const formatowanie_daty = (znacznik: string) =>
  new Date(znacznik).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

export const czy_dlugi_opis = (opis: string) =>
  opis.length > PROG_DLUGIEGO_OPISU || opis.split('\n').length > 3;

type StanPostow = 'ladowanie' | 'gotowe' | 'blad';

// Dane z endpointu /api/instagram, który po stronie serwera cache'uje odpowiedź Graph API
export function usePostyInstagram(aktywne = true) {
  const [posty, setPosty] = useState<PostInstagram[]>([]);
  const [stan, setStan] = useState<StanPostow>('ladowanie');

  useEffect(() => {
    if (!aktywne) return;
    let aktywny = true;
    fetch(`/api/instagram?limit=${LIMIT_POBIERANYCH}`)
      .then((odpowiedz) => (odpowiedz.ok ? odpowiedz.json() : null))
      .then((dane) => {
        if (!aktywny) return;
        if (dane?.success) {
          setPosty(filtrowanie_postow(dane.data));
          setStan('gotowe');
        } else {
          setStan('blad');
        }
      })
      .catch(() => aktywny && setStan('blad'));
    return () => {
      aktywny = false;
    };
  }, [aktywne]);

  return { posty, stan };
}
