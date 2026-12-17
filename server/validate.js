// Small dependency-free validation helpers.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MODES = ['sea', 'air', 'land'];
export const DIRECTIONS = ['export', 'import'];
export const ENQUIRY_KINDS = ['shipment', 'quote', 'partner', 'trade', 'contact'];
export const PARTNER_ROLES = ['buyer', 'supplier', 'logistics'];

const clean = (v, max) =>
  typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '';

const cleanLong = (v, max) =>
  typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '';

/**
 * Validate an enquiry payload. Returns { ok, errors, value }.
 * `errors` maps field name to a human readable message.
 */
export function validateEnquiry(body = {}) {
  const errors = {};
  const kind = clean(body.kind, 20);
  if (!ENQUIRY_KINDS.includes(kind)) {
    return { ok: false, errors: { kind: 'Unknown enquiry type.' } };
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const company = clean(body.company, 160);
  const phone = clean(body.phone, 40);

  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && !/^[+\d][\d\s().-]{5,}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  const details = {};

  if (kind === 'shipment') {
    const mode = clean(body.mode, 10);
    if (!MODES.includes(mode)) errors.mode = 'Choose a transport mode.';
    details.mode = mode;
    details.direction = DIRECTIONS.includes(body.direction) ? body.direction : 'export';
    details.origin = clean(body.origin, 120);
    details.destination = clean(body.destination, 120);
    details.cargo = clean(body.cargo, 160);
    if (!details.origin) errors.origin = 'Enter the origin city or country.';
    if (!details.destination) errors.destination = 'Enter the destination city or country.';
    if (!details.cargo) errors.cargo = 'Tell us what you are shipping.';
  }

  if (kind === 'quote') {
    details.category = clean(body.category, 80);
    details.quantity = clean(body.quantity, 80);
    details.destination = clean(body.destination, 120);
    details.message = cleanLong(body.message, 2000);
    if (!details.category) errors.category = 'Choose a product category.';
    if (details.message.length < 10) errors.message = 'Please describe your requirement (at least 10 characters).';
  }

  if (kind === 'partner') {
    const role = clean(body.role, 20);
    if (!PARTNER_ROLES.includes(role)) errors.role = 'Choose how you would like to partner.';
    details.role = role;
    details.country = clean(body.country, 80);
    details.categories = clean(body.categories, 200);
    details.message = cleanLong(body.message, 2000);
    if (!details.country) errors.country = 'Enter your country.';
    if (!company) errors.company = 'Enter your company name.';
  }

  if (kind === 'trade') {
    details.direction = DIRECTIONS.includes(body.direction) ? body.direction : '';
    details.product = clean(body.product, 160);
    details.origin = clean(body.origin, 120);
    details.destination = clean(body.destination, 120);
    details.message = cleanLong(body.message, 2000);
    if (!details.direction) errors.direction = 'Choose import or export.';
    if (!details.product) errors.product = 'Enter the product you want to trade.';
    if (details.message.length < 10) errors.message = 'Please add a few details (at least 10 characters).';
  }

  if (kind === 'contact') {
    details.subject = clean(body.subject, 160);
    details.message = cleanLong(body.message, 2000);
    if (details.message.length < 10) errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: { kind, name, email, company, phone, details },
  };
}

export function validateReview(body = {}) {
  const errors = {};
  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 160);
  const message = cleanLong(body.message, 1200);

  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (message.length < 20) errors.message = 'Please write at least 20 characters.';

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: { name, company, email, message },
  };
}
