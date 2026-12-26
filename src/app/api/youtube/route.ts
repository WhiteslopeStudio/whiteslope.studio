import { NextResponse } from 'next/server';

// Kanał Whiteslope Studio. Oficjalny kanał RSS YouTube nie wymaga klucza API.
const ID_KANALU = 'UCcuQvVWmQ02-hhR1e0iRm9A';
const ADRES_KANALU = `https://www.youtube.com/feeds/videos.xml?channel_id=${ID_KANALU}`;
const LIMIT = 12;

type Film = { id: string; tytul: string; data: string };

const odkodowanie = (tekst: string) =>
  tekst.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

// Wyciąga z kanału RSS id filmu, tytuł i datę publikacji
function parsowanie_kanalu(xml: string): Film[] {
  const wpisy = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
  return wpisy
    .map((wpis) => ({
      id: wpis.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? '',
      tytul: odkodowanie(wpis.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
      data: wpis.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
    }))
    .filter((film) => film.id && film.tytul)
    .slice(0, LIMIT);
}

export async function GET() {
  try {
    const odpowiedz = await fetch(ADRES_KANALU, { next: { revalidate: 3600 } });
    if (!odpowiedz.ok) {
      return NextResponse.json({ success: false, error: 'YouTube feed could not be loaded.' }, { status: 502 });
    }
    return NextResponse.json({ success: true, data: parsowanie_kanalu(await odpowiedz.text()) });
  } catch {
    return NextResponse.json({ success: false, error: 'YouTube feed could not be loaded.' }, { status: 502 });
  }
}
