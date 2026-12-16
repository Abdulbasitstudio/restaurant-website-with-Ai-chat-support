"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { photos } from "@/lib/photos";

// Shows the photo, or the drawing if there is none or it cannot load.
export default function Photo({ name, alt, ratio, children }: { name: string; alt: string; ratio: string; children: ReactNode }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => { if (img.current?.complete && !img.current.naturalWidth) setFailed(true); }, []);
  if (!photos[name] || failed) return <>{children}</>;
  return <img ref={img} className="art photo" style={{ aspectRatio: ratio }} alt={alt}
    src={`https://images.unsplash.com/${photos[name]}?w=800&q=70&auto=format&fit=crop`} onError={() => setFailed(true)} />;
}
