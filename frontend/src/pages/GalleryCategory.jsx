import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { useParams, Link } from "react-router-dom";

export default function GalleryCategory() {
  const { name } = useParams();
  const [photos, setPhotos] = useState([]);
  const title = useMemo(() => decodeURIComponent(name || ""), [name]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await api.getGalleryPhotos(title);
        setPhotos(data);
      } catch (e) {
        console.log("Gallery photos failed");
      }
    };
    load();
  }, [title]);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
          <Link className="text-white/70 hover:text-white" to="/">← Back</Link>
        </div>
        <div className="mt-8 columns-1 md:columns-2 lg:columns-3 gap-4 [column-fill:_balance]"><!-- Masonry-like using CSS columns -->
          {photos.map((ph) => (
            <img key={ph.id} src={ph.url} alt="" loading="lazy" className="mb-4 w-full break-inside-avoid rounded-xl border border-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}