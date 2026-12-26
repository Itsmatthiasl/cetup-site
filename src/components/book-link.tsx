"use client";

import { useBooking } from "@/components/booking-modal";
import type { BookingButton } from "@/lib/funnel";

export function BookLink({
  from,
  className,
  children,
}: {
  from: BookingButton;
  className?: string;
  children: React.ReactNode;
}) {
  const open = useBooking();
  return (
    <button type="button" className={className} onClick={() => open(from)}>
      {children}
    </button>
  );
}
