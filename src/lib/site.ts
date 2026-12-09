export const SITE_NAME = "BitForge Innovations";
export const SITE_URL = "https://www.bitforgeinnovation.com";
export const SITE_EMAIL = "support@bitforgeinnovation.com";
export const SITE_PHONE = "+92 324 1839905";
export const SITE_PHONE_HREF = "tel:+923241839905";
export const SITE_ADDRESS = "Alfiza Glass Tower, Near Nipa Chowrangi,\nGulshan Block 10-A, Karachi";
export const SITE_HOURS = "Monday to Friday, 10:00 to 19:00 PKT";
export const BOOKING_URL = "https://cal.com/muhammad-asad-6rphhy/15min";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
