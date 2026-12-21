import { NextResponse } from 'next/server';

// Token z konfiguracji "API setup with Unified login" (token użytkownika systemowego) działa na hoście graph.facebook.com
const INSTAGRAM_API_URL = 'https://graph.facebook.com';
// children{...} daje kolejne zdjęcia karuzeli
const MEDIA_FIELDS = 'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,username,children{id,media_type,media_url,thumbnail_url}';

// limit (1-24) pozwala sekcji Aktualności pobrać więcej postów; bez parametru zostaje 8 jak dotąd
const LIMIT_DOMYSLNY = 8;
const LIMIT_MAKSYMALNY = 24;

export async function GET(request: Request) {
  const limit = Math.min(Math.max(Number(new URL(request.url).searchParams.get('limit')) || LIMIT_DOMYSLNY, 1), LIMIT_MAKSYMALNY);
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const accountId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

  if (!accessToken || !accountId) {
    return NextResponse.json(
      { success: false, error: 'Instagram integration is not configured.' },
      { status: 503 },
    );
  }

  try {
    const url = new URL(`${INSTAGRAM_API_URL}/${accountId}/media`);
    url.searchParams.set('fields', MEDIA_FIELDS);
    url.searchParams.set('limit', String(limit));
    url.searchParams.set('access_token', accessToken);

    const response = await fetch(url, {
      next: { revalidate: 600 },
    });
    const payload = await response.json();

    if (!response.ok) {
      console.error('Instagram API error:', payload);
      return NextResponse.json(
        { success: false, error: 'Instagram feed could not be loaded.' },
        { status: response.status },
      );
    }

    return NextResponse.json(
      { success: true, data: payload.data ?? [] },
      { headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600' } },
    );
  } catch (error) {
    console.error('Instagram feed error:', error);
    return NextResponse.json(
      { success: false, error: 'Instagram feed could not be loaded.' },
      { status: 500 },
    );
  }
}
