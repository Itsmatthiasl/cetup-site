import Image from "next/image";
import { trust } from "@/config/site";

function Star() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="#e6b325"
        d="M10 1.4 12.4 6.7l5.8.7-4.3 3.9 1.2 5.6L10 14.2 4.9 17l1.2-5.7L1.8 7.4l5.8-.7L10 1.4Z"
      />
    </svg>
  );
}

export function Trust() {
  return (
    <div className="trust">
      <span className="stars" aria-label="5 stars">
        <Star />
        <Star />
        <Star />
        <Star />
        <Star />
      </span>
      <span className="trust-label">{trust.label}</span>
      <div className="faces">
        {trust.avatars.map((person) =>
          person.photo ? (
            <Image
              key={person.name}
              className="face"
              src={person.photo}
              alt={person.name}
              width={160}
              height={160}
              style={{ width: 36, height: 36, objectFit: "cover" }}
            />
          ) : (
            <span
              key={person.name}
              className="face slot"
              role="img"
              aria-label={`${person.name}. Photo slot. Add a real photo in src/config/site.ts.`}
            >
              {person.initials}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
