// src/components/FeaturedDestinations.tsx
import React, { useMemo, useState } from "react";
import type { Trek } from "../data/treks";
import { treks } from "../data/treks";

interface Props {
  onTrekClick: (name: string, imageUrl?: string) => void;
  initialCount?: number;
  fallbackImage?: string;
}

const DEFAULT_INITIAL = 8;
const DEFAULT_FALLBACK = "/images/fallback-hero.png";

const FeaturedDestinations: React.FC<Props> = ({
  onTrekClick,
  initialCount = DEFAULT_INITIAL,
  fallbackImage = DEFAULT_FALLBACK,
}) => {
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(
    () => (expanded ? treks : treks.slice(0, initialCount)),
    [expanded, initialCount]
  );

  const openTrek = (t: Trek) => {
    const img = t.imageUrl || t.hero_image || "";
    onTrekClick(t.name, img);
  };

  return (
    <section id="featured" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark font-display">
            Explore Popular Treks
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
            Discover India’s best trekking destinations with detailed views.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {visible.map((t: Trek, idx) => (
            <div
              key={t.id ?? `${t.name}-${idx}`}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform hover:-translate-y-1"
            >
              {/* IMAGE */}
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={t.imageUrl}
                  alt={t.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    if (!img.dataset.fallback) {
                      img.dataset.fallback = "true";
                      img.src = fallbackImage;
                    }
                  }}
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col gap-3">

                {/* Name + State */}
                <h3 className="text-xl font-bold text-brand-dark">{t.name}</h3>
                <p className="text-sm text-gray-500">{t.state}</p>

                {/* Duration & Price */}
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs px-3 py-1 bg-gray-100 rounded-full shadow-sm">
                    {t.duration_days}
                  </span>

                  <span className="text-sm font-semibold text-brand-dark">
                    ₹{t.price_start.toLocaleString()}{" "}
                    <span className="text-gray-500 text-xs">onwards</span>
                  </span>
                </div>

                {/* Departure Days */}
                <div className="text-xs text-gray-600 mt-1">
                  <span className="font-semibold text-gray-700">Departure Days: </span>
                  {t.operating_days}
                </div>

                {/* View Button */}
                <button
                  onClick={() => openTrek(t)}
                  className="mt-3 w-full py-2 bg-brand-primary text-white rounded-lg hover:bg-orange-600 transition"
                >
                  View Details
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* SHOW ALL BUTTON */}
        {treks.length > initialCount && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setExpanded((s) => !s)}
              className="px-6 py-3 bg-brand-primary text-white rounded-lg font-semibold hover:bg-brand-primary-dark"
            >
              {expanded ? "Show Less" : "Show All Treks"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedDestinations;
