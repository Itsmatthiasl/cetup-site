import { placeholders } from "@/config/site";

export function bookingHref(): string {
  const url = placeholders.bookingUrl.trim();
  return url || "#book";
}

export function bookingIsExternal(): boolean {
  return /^https?:\/\//i.test(placeholders.bookingUrl.trim());
}
