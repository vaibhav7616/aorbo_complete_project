// src/components/TripStylesPage.tsx
import React, { useState } from "react";
import type { Page } from "../App";
import type { Trek } from "../data/treks";
import { treks } from "../data/treks";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000&auto=format&fit=crop";

interface Props {
  onNavigate: (page: Page, payload?: any) => void;
  onTrekClick?: (nameOrId: string, imageUrl?: string) => void;
  selectedStyle?: string | null;
}

type StyleMeta = {
  title: string;
  description: string;
  palette: [string, string];
  sampleTreks?: string[];
  imageUrl?: string;
  hero_image?: string;
};

// ------------------------------------------------
// Style Map
// ------------------------------------------------
const styleDetailsMap: Record<string, StyleMeta> = {
  Himalayan: {
    title: "Himalayan Treks",
    description:
      "High-altitude treks with dramatic mountain scenery — alpine passes, snow fields and big views.",
    palette: ["#ff8a00", "#e52e71"],
    sampleTreks: ["Manali", "Kedernath"],
    imageUrl: "/assets/_/assets/tripstyles/himalayan treks.png",
    hero_image: "/assets/_/assets/tripstyles/himalayan treks.png",
  },

  Weekend: {
    title: "Weekend Escapes",
    description:
      "Short, easy hikes and mini-treks ideal for a weekend recharge near cities.",
    palette: ["#06b6d4", "#3b82f6"],
    sampleTreks: [
      "Gokarna",
      "Goa",
      "Dandeli",
      "Coorg",
      "Chikamagaluru",
      "Araku",
      "Ooty",
      "Coonoor",
    ],
    imageUrl: "/assets/_/assets/tripstyles/weekend escape.png",
    hero_image: "/assets/_/assets/tripstyles/weekend escape.png",
  },

  Coastal: {
    title: "Coastal Trails",
    description:
      "Relaxed seaside routes and cliff walks with scenic ocean views and sunsets.",
    palette: ["#06b6d4", "#14b8a6"],
    sampleTreks: ["Gokarna", "Goa", "Pondicherry"],
    imageUrl: "/assets/_/assets/tripstyles/coastal trails.png",
    hero_image: "/assets/_/assets/tripstyles/coastal trails.png",
  },

  Monsoon: {
    title: "Monsoon Treks",
    description:
      "Lush-green routes, waterfalls and cool, misty valleys — great for nature lovers.",
    palette: ["#10b981", "#06b6d4"],
    sampleTreks: ["Andharban", "Dudhsagar", "Wayanad", "Araku", "Coorg", "Kerala"],
    imageUrl: "/assets/_/assets/tripstyles/monsoon.png",
    hero_image: "/assets/_/assets/tripstyles/monsoon.png",
  },

  Spiritual: {
    title: "Spiritual Journeys",
    description:
      "Calm routes visiting temples, pilgrimage spots and cultural highlights.",
    palette: ["#8b5cf6", "#ec4899"],
    sampleTreks: ["kedernath"],
    imageUrl: "/assets/_/assets/tripstyles/spiritual (3).png",
    hero_image: "/assets/_/assets/tripstyles/spiritual (3).png",
  },

  Family: {
    title: "Family Friendly",
    description:
      "Gentle, accessible treks for mixed-age groups — safe & comfortable itineraries.",
    palette: ["#f97316", "#f59e0b"],
    sampleTreks: [
      "Ooty",
      "Coonoor",
      "Wayanad",
      "Coorg",
      "Araku",
      "Alleppey",
      "Pondicherry",
      "Dandeli",
    ],
    imageUrl: "/assets/_/assets/tripstyles/family and friendly (3).png",
    hero_image: "/assets/_/assets/tripstyles/family and friendly (3).png",
  },
};

// ------------------------------------------------
// Helper Functions
// ------------------------------------------------
const readImageFromTrek = (t: Trek): string =>
  t.imageUrl || t.hero_image || FALLBACK_IMAGE;

function treksForStyle(styleKey: string): Trek[] {
  const key = styleKey.toLowerCase();
  return treks.filter((t) => {
    const tags = Array.isArray(t.tags) ? t.tags.map((x) => x.toLowerCase()) : [];
    if (tags.includes(key)) return true;

    const toText = (v: any) => (v ? v.toString().toLowerCase() : "");
    return (
      toText(t.name).includes(key) ||
      toText(t.short_desc).includes(key)
    );
  });
}

function findTrekByName(name: string): Trek | undefined {
  const n = name.trim().toLowerCase();
  return (
    treks.find((t) => t.name.toLowerCase() === n) ||
    treks.find((t) => t.name.toLowerCase().includes(n))
  );
}

// ------------------------------------------------
// Main Component
// ------------------------------------------------
const TripStylesPage: React.FC<Props> = ({
  onNavigate,
  onTrekClick,
  selectedStyle = null,
}) => {
  const detailKey = selectedStyle || null;
  const detail = detailKey ? styleDetailsMap[detailKey] : null;

  const handleOpenTrek = (name: string) => {
    const found = findTrekByName(name);
    const image = found ? readImageFromTrek(found) : FALLBACK_IMAGE;
    onTrekClick?.(found?.name ?? name, image);
  };

  // --- State for sample treks
  const [showSampleAll, setShowSampleAll] = useState(false);

  // --- State for style treks
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-10 px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-bold text-brand-dark">
            {detail ? detail.title : "Trip Styles"}
          </h1>

          <button
            onClick={() => onNavigate(detail ? "styles" : "home")}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
          >
            {detail ? "Back to all styles" : "Back to home"}
          </button>
        </div>

        {/* DETAIL VIEW */}
        {detail ? (
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Banner */}
            <div className="rounded-2xl overflow-hidden shadow">
              <img
                src={detail.hero_image || detail.imageUrl || FALLBACK_IMAGE}
                alt={detail.title}
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Right */}
            <div className="flex flex-col">
              <h2 className="text-3xl font-semibold mb-3">{detail.title}</h2>
              <p className="text-gray-700 mb-4">{detail.description}</p>

              {/* Sample Treks */}
              <div className="mb-6">
                <div className="font-medium text-gray-800 mb-2">
                  Sample treks
                </div>

                {(() => {
                  const styleTreks = treksForStyle(detailKey!);
                  const sample = styleTreks.slice(
                    0,
                    showSampleAll ? styleTreks.length : 6
                  );

                  return (
                    <>
                      <div className="flex flex-wrap gap-2">
                        {sample.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => handleOpenTrek(t.name)}
                            className="text-sm px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200"
                          >
                            {t.name}
                          </button>
                        ))}
                      </div>

                      {styleTreks.length > 6 && (
                        <button
                          onClick={() => setShowSampleAll(!showSampleAll)}
                          className="mt-2 text-brand-primary text-sm underline"
                        >
                          {showSampleAll ? "Show Less" : "+ More"}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>

              {/* Treks in this style */}
              <div className="mt-4">
                <div className="font-medium text-gray-900 mb-3 text-lg">
                  Treks in this style
                </div>

                {(() => {
                  const styleTreks = treksForStyle(detailKey!);

                  const visibleTreks = showAll
                    ? styleTreks
                    : styleTreks.slice(0, 5);

                  return (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {visibleTreks.map((t) => (
                          <div
                            key={t.id}
                            onClick={() => handleOpenTrek(t.name)}
                            className="flex items-center gap-3 bg-white rounded-lg p-2 shadow-sm hover:shadow-md cursor-pointer"
                          >
                            <div className="w-24 h-16 rounded-md overflow-hidden bg-gray-100">
                              <img
                                src={t.imageUrl || FALLBACK_IMAGE}
                                alt={t.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="flex-1">
                              <div className="font-semibold text-brand-dark">
                                {t.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {t.state}
                              </div>
                            </div>

                            <div className="text-sm text-gray-600">
                              {t.currency} {t.price_start}
                            </div>
                          </div>
                        ))}
                      </div>

                      {styleTreks.length > 5 && (
                        <button
                          onClick={() => setShowAll(!showAll)}
                          className="mt-3 text-brand-primary text-sm underline"
                        >
                          {showAll ? "Show Less" : "+ More"}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>

              {/* Buttons */}
              <div className="mt-6 flex gap-4">
                <button
                  onClick={() => onNavigate("explore")}
                  className="px-5 py-3 bg-brand-primary text-white rounded-lg shadow hover:bg-brand-primary-dark"
                >
                  Explore Treks
                </button>
                <button
                  onClick={() => onNavigate("home")}
                  className="px-4 py-3 bg-white border rounded-lg hover:shadow"
                >
                  Back Home
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* GRID VIEW */
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {Object.keys(styleDetailsMap).map((k) => {
              const s = styleDetailsMap[k];

              return (
                <article
                  key={k}
                  onClick={() => onNavigate("styles", k)}
                  className="rounded-2xl overflow-hidden shadow-lg hover:-translate-y-1 transition cursor-pointer"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={s.imageUrl || FALLBACK_IMAGE}
                      alt={s.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 bg-white">
                    <h3 className="text-lg font-semibold text-brand-dark mb-1">
                      {s.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                      {s.description}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                      {s.sampleTreks?.slice(0, 3).map((name) => (
                        <button
                          key={name}
                          className="px-3 py-1 bg-gray-100 rounded-full hover:bg-gray-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenTrek(name);
                          }}
                        >
                          {name}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => onNavigate("styles", k)}
                      className="mt-3 w-full py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-primary-dark"
                    >
                      View Details
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TripStylesPage;
