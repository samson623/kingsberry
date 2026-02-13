type Args = { itemId: string; channel: string; status: string };

export function getMockComps({ itemId, channel, status }: Args) {
  const now = () => new Date().toISOString();
  const base = [
    { title: 'Nintendo Game Boy DMG-01 - Tested', price_cents: 8999, currency: 'USD', condition: 'good', status: 'active', source: 'ebay', url: 'https://www.ebay.com/itm/123456', captured_at: now() },
    { title: 'Nintendo Game Boy DMG-01 - For Parts', price_cents: 6497, currency: 'USD', condition: 'for_parts', status: 'active', source: 'ebay', url: 'https://www.ebay.com/itm/123457', captured_at: now() },
    { title: 'Nintendo Game Boy DMG-01 - Sold', price_cents: 9500, currency: 'USD', condition: 'good', status: 'sold', source: 'tcgplayer', url: 'https://www.tcgplayer.com/product/abcdef', captured_at: now() }
  ] as const;

  return base.filter(r =>
    (channel==='all' || r.source===channel) &&
    (status==='all' || r.status===status)
  );
}
