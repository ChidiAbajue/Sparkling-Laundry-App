export const ORDER_MINIMUM_QUANTITY = 5
export const MAX_GARMENT_REFERENCES = 5
export const ALLOWED_PICKUP_CATEGORIES = [
  'Garments','Curtains & Duvets','Shoes & Bags','Native & Formal',
  'Bedding','Express Laundry','Business Laundry',
]

export function validateBooking(order) {
  const errors = {}
  if (!Array.isArray(order.categories) || !order.categories.length) errors.categories = 'Choose at least one laundry type.'
  if (!Number.isInteger(Number(order.qty)) || Number(order.qty) < ORDER_MINIMUM_QUANTITY) errors.qty = `A pickup needs at least ${ORDER_MINIMUM_QUANTITY} items.`
  if (!order.date) errors.date = 'Choose a pickup date.'
  if (!order.slot) errors.slot = 'Choose a pickup time.'
  if (!order.address) errors.address = 'Add a pickup address or use your current location.'
  if (!order.phone || String(order.phone).replace(/\D/g,'').length < 10) errors.phone = 'Enter a reachable Nigerian phone number.'
  if (order.recurring && !['Weekly','Bi-weekly','Monthly'].includes(order.recurring)) errors.recurring = 'Choose a valid repeat schedule.'
  return { valid: Object.keys(errors).length === 0, errors }
}

export function validateInvoiceLine(line) {
  return Boolean(line?.item && Number(line.qty) > 0 && line.service && Number(line.stainQty || 0) <= Number(line.qty))
}
