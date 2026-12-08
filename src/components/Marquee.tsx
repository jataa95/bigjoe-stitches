import { Star } from "./icons";

export function Marquee({ items }: { items: string[] }) {
  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((t, i) => (
        <span className="marquee-item" key={i}>
          {t}
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
