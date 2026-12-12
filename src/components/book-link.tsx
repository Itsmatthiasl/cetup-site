import { bookingHref, bookingIsExternal } from "@/lib/booking";

export function BookLink({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const external = bookingIsExternal();
  return (
    <a
      className={className}
      href={bookingHref()}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
