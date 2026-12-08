export const preferredRegion = ['hnd1'];
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get('target') === 'binance'
    ? 'https://api.binance.com'
    : 'https://api.bybit.com';
  const path = searchParams.get('path') || '';

  const upstreamUrl = new URL(target + path);
  searchParams.forEach((value, key) => {
    if (key !== 'target' && key !== 'path') {
      upstreamUrl.searchParams.set(key, value);
    }
  });

  const headers = {};
  request.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (lower.startsWith('x-bapi-') || lower === 'x-mbx-apikey') {
      headers[key] = value;
    }
  });

  const res = await fetch(upstreamUrl.toString(), { method: 'GET', headers });
  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { 'Content-Type': 'application/json' }
  });
}
