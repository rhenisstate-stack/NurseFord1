"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import NclexTrackLanding, {
  type NclexTrackSlug,
} from "@/app/(web)/includes/components/NclexTrackLanding";

function NclexContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const trackParam = (searchParams?.get("track") || "").toLowerCase();

  const [track, setTrack] = useState<NclexTrackSlug>(() =>
    trackParam === "pn" || trackParam === "lpn" || trackParam === "nclex-pn"
      ? "nclex-pn"
      : "nclex-rn"
  );

  useEffect(() => {
    if (trackParam === "pn" || trackParam === "lpn" || trackParam === "nclex-pn") {
      setTrack("nclex-pn");
    } else if (trackParam === "rn" || trackParam === "nclex-rn") {
      setTrack("nclex-rn");
    }
  }, [trackParam]);

  const handleTrackSwitch = (nextTrack: NclexTrackSlug) => {
    setTrack(nextTrack);
    router.replace(`/nclex?track=${nextTrack === "nclex-pn" ? "pn" : "rn"}`, {
      scroll: false,
    });
  };

  return (
    <NclexTrackLanding
      track={track}
      showTrackSwitcher
      onTrackSwitch={handleTrackSwitch}
    />
  );
}

export default function NclexPage() {
  return (
    <Suspense fallback={null}>
      <NclexContent />
    </Suspense>
  );
}
