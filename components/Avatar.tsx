"use client";

import { useEffect, useRef, useState } from "react";

export default function Avatar() {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // The image may finish loading before React hydrates, so check it once on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className="photo">
      <div className="ph">EA</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src="/photo.jpg"
        alt="Emsallinur Arıca"
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </div>
  );
}
