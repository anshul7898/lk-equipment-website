/**
 * Public business details for L. K. Equipment.
 *
 * Contact values can be overridden at build time with NEXT_PUBLIC_* environment
 * variables (see .env.example). Items marked "confirm" are listed in
 * docs/content-audit.md for the owner to verify before launch.
 */

function digitsOnly(value: string) {
  return value.replace(/[^\d+]/g, "");
}

/** Format an E.164 Indian number as "+91 79427 87662"; other numbers are left as given. */
export function formatPhone(e164: string) {
  const d = digitsOnly(e164);
  const m = /^\+91(\d{5})(\d{5})$/.exec(d);
  return m ? `+91 ${m[1]} ${m[2]}` : e164;
}

// confirm: +91 79427 87662 is the call-forwarding number shown on the current website.
const phone = digitsOnly(process.env.NEXT_PUBLIC_PHONE || "+917942787662");

// WhatsApp stays hidden until the official number is configured.
const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "") || null;

// No business email is published on the current website.
const email = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || null;

const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.lkequipment.in").replace(/\/$/, "");

export const site = {
  name: "L. K. Equipment",
  /** Other spellings of the name in use: the YouTube channels are "L.K Equipment Nagpur" and "Lk Equipment". */
  alternateNames: ["LK Equipment", "L.K. Equipment"],
  url,
  tagline: "Water park, playground and outdoor gym equipment manufacturer in Nagpur",
  description:
    "L. K. Equipment designs and manufactures FRP water slides, aqua play stations, rain dance setups, playground multiplay systems, outdoor gym equipment and park benches in Nagpur, Maharashtra.",
  founded: 2008, // confirm: the profile says 2008, the mobile profile says 2009
  phone: { tel: phone, display: formatPhone(phone) },
  whatsapp,
  email,
  gstin: "27AADFL7166R1ZI",
  legalForm: "Partnership firm",
  leadership: [{ name: "Akash Lalwani", role: "Managing Director and CEO" }],
  office: {
    label: "Office",
    lines: ["6B, Rajat Hills, Opp. NBSS", "Amravati Road, Kachimet", "Nagpur 440033, Maharashtra"],
    street: "6B, Rajat Hills, Opp. NBSS, Amravati Road, Kachimet",
    locality: "Nagpur",
    region: "Maharashtra",
    postalCode: "440033",
    country: "IN",
    mapQuery: "L.K Equipment, Rajat Hills, Amravati Road, Kachimet, Nagpur 440033",
  },
  works: {
    label: "Factory",
    lines: ["Wanjra Layout, Kamptee Road", "Pilli Nadi, Nagpur, Maharashtra"],
  },
  social: {
    youtube: "https://www.youtube.com/@l.kequipmentnagpur5350",
  },
} as const;

export function telHref() {
  return `tel:${site.phone.tel}`;
}

export function whatsappHref(message: string) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function officeMapsHref() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.office.mapQuery)}`;
}

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
