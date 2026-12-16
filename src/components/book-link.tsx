"use client";

import { useBooking } from "@/components/booking-modal";

export function BookLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const open = useBooking();
  return (
    <button type="button" className={className} onClick={open}>
      {children}
    </button>
  );
}
