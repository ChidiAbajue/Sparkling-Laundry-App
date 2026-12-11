export const DEFAULT_PRICE_CATALOG = [
  ['Shirts / T-shirts', 400, 'garment'],
  ['Polos', 300, 'garment'],
  ['Trousers / Jeans', 500, 'garment'],
  ['Shorts / Knickers', 300, 'garment'],
  ['Wrappers', 500, 'garment'],
  ['Jalabiya', 1000, 'garment'],
  ['Jalabiya — White', 1200, 'garment'],
  ['Native wear (2-piece)', 800, 'garment'],
  ['Gowns', 500, 'garment'],
  ['Suits', 1200, 'garment'],
  ['Bed sheets', 600, 'garment'],
  ['Bed sheets — White', 800, 'garment'],
  ['Duvet', 1500, 'garment'],
  ['Duvet — White', 2000, 'garment'],
  ['Wash & Iron', 400, 'service'],
  ['Wash & Fold', 300, 'service'],
  ['Ironing Only', 300, 'service'],
  ['Express Laundry surcharge', 500, 'service'],
  ['Deep Stain Treatment (per cloth)', 300, 'service'],
  ['Outside-Ifite delivery fee', 1000, 'service'],
].map(([name, price, type], index) => ({
  id: `rate-${index}`,
  name,
  price,
  type,
  available: true,
  schemaVersion: 2,
}))

export function hydratePriceCatalog(raw) {
  if (!Array.isArray(raw) || raw.length === 0) return DEFAULT_PRICE_CATALOG
  const valid = raw.filter(item => item && typeof item.name === 'string' && Number.isFinite(Number(item.price)))
  if (!valid.length) return DEFAULT_PRICE_CATALOG
  const byName = new Map(valid.map((item, index) => [item.name, {
    id: item.id || `migrated-${index}`,
    name: item.name,
    price: Number(item.price),
    type: item.type === 'service' ? 'service' : 'garment',
    available: item.available !== false,
    schemaVersion: 2,
  }]))
  // Merge missing defaults into stale catalogs without overwriting admin edits.
  DEFAULT_PRICE_CATALOG.forEach(item => { if (!byName.has(item.name)) byName.set(item.name, item) })
  return [...byName.values()]
}
