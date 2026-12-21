import { placeholders } from "@/config/site";

/** Live event URL. Switch this one constant when the demo event is replaced. */
export function bookingEventUrl(): string {
  return placeholders.bookingUrl.trim();
}

export type BookingGuest = {
  name: string;
  email: string;
  phone: string;
};

/**
 * Inline Calendly URL. Prefills name, email, and the phone on the first
 * custom answer (a1) and the location field. Quiz tracking lives in lib/funnel.ts.
 */
export function calendlyEmbedUrl(guest: BookingGuest): string | null {
  return calendlyUrl(guest, true);
}

/** Same event in a new tab when the embed cannot load. */
export function calendlyFallbackUrl(guest: BookingGuest): string {
  return calendlyUrl(guest, false) || bookingEventUrl();
}

function calendlyUrl(guest: BookingGuest, embed: boolean): string | null {
  try {
    const url = new URL(bookingEventUrl());
    if (url.protocol !== "https:" || url.hostname !== "calendly.com" || url.username || url.password) {
      return null;
    }
    url.search = "";
    url.hash = "";
    if (embed && typeof window !== "undefined") {
      url.searchParams.set("embed_domain", window.location.hostname);
      url.searchParams.set("embed_type", "Inline");
      url.searchParams.set("hide_event_type_details", "1");
    }
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("name", guest.name);
    url.searchParams.set("email", guest.email);
    url.searchParams.set("a1", guest.phone);
    url.searchParams.set("location", guest.phone);
    return url.href;
  } catch {
    return null;
  }
}
