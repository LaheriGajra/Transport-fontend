
import { LiveTrackingMap } from "@/components/desk/LiveTrackingMap";
import { readBilties, type Bilty } from "@/lib/company";
import Link from "@/components/ui/Link";
import { useSearchParams } from "react-router-dom";
import { Suspense, useEffect, useState } from "react";

function TrackingContent() {
  const [search] = useSearchParams();
  const [bilties, setBilties] = useState<Bilty[]>([]);
  const biltyId = search.get("bilty") || undefined;

  useEffect(() => {
    setBilties(readBilties());
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="kicker">Track</div>
          <h1 className="display-title mt-2 text-3xl">Track trucks</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Select an LR to follow one truck, or tap All trucks to see every LR truck live.
          </p>
        </div>
        <Link
          href="/desk/bilty"
          className="rounded-full border border-line bg-panel px-4 py-2 text-sm font-bold text-navy shadow-soft hover:border-accent/30"
        >
          Open bilty list
        </Link>
      </div>

      <LiveTrackingMap bilties={bilties} initialBiltyId={biltyId} />
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm font-semibold text-muted">Loading tracking…</div>
      }
    >
      <TrackingContent />
    </Suspense>
  );
}
