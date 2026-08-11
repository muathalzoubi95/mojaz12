import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

// In-memory cache (per-isolate) to avoid repeated lookups for the same BIN.
const _binCache = new Map();

export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));
    const bin = String(body.bin || "").replace(/\D/g, "").slice(0, 8);
    if (bin.length < 6) {
      return Response.json({ error: "bin must be at least 6 digits" }, { status: 400 });
    }

    if (_binCache.has(bin)) return Response.json(_binCache.get(bin));

    // Source 1: binlist.net
    try {
      const r = await fetch(`https://lookup.binlist.net/${bin}`, {
        headers: { "Accept-Version": "3", "Accept": "application/json" },
      });
      if (r.ok) {
        const data = await r.json();
        const result = {
          scheme: data.scheme || null,
          type: data.type || null,
          brand: data.brand || null,
          prepaid: data.prepaid || false,
          bank: data.bank?.name || null,
          bank_url: data.bank?.url || null,
          bank_phone: data.bank?.phone || null,
          country: data.country?.name || null,
          country_code: data.country?.alpha2 || null,
          emoji: data.country?.emoji || null,
          source: "binlist",
        };
        _binCache.set(bin, result);
        return Response.json(result);
      }
    } catch (e) { /* fall through */ }

    // Source 2: kindbanklookup / ourbins fallback
    try {
      const r = await fetch(`https://bins.antipublic.cc/bins/${bin}`);
      if (r.ok) {
        const data = await r.json();
        const result = {
          scheme: (data.brand || data.scheme || "").toLowerCase() || null,
          type: data.type || null,
          brand: data.brand || null,
          prepaid: false,
          bank: data.bank || null,
          bank_url: null,
          bank_phone: null,
          country: data.country_name || null,
          country_code: data.country || null,
          emoji: data.country_flag || null,
          source: "antipublic",
        };
        _binCache.set(bin, result);
        return Response.json(result);
      }
    } catch (e) { /* fall through */ }

    return Response.json({ error: "bin not found" }, { status: 404 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}