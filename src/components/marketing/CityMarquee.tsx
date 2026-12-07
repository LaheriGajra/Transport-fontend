"use client";

const cities = [
  "Mumbai",
  "Pune",
  "Surat",
  "Ahmedabad",
  "Indore",
  "Jaipur",
  "Delhi",
  "Nagpur",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Kolkata",
];

export function CityMarquee() {
  const row = [...cities, ...cities];
  return (
    <div className="mask-fade-x overflow-hidden border-y border-line/70 bg-panel/60 py-4 backdrop-blur">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap px-4">
        {row.map((city, i) => (
          <span
            key={`${city}-${i}`}
            className="inline-flex items-center gap-10 text-sm font-bold tracking-wide text-[#4a5d76]"
          >
            {city}
            <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
          </span>
        ))}
      </div>
    </div>
  );
}
