import React, { useState } from "react";
import type { Trek } from "../data/treks";
import { treks } from "../data/treks";

interface TrekDetailsProps {
  trek: Trek;
  onClose: () => void;
  onViewTrek?: (trekId: string) => void;
}

const TrekDetails: React.FC<TrekDetailsProps> = ({ trek, onClose, onViewTrek }) => {
  const [showAllCompanies, setShowAllCompanies] = useState(false);
  const [showAllRelated, setShowAllRelated] = useState(false);

  const displayedCompanies = showAllCompanies
    ? trek.operators || []
    : (trek.operators || []).slice(0, 2);

  const relatedTreks = treks.filter(
    (t) => t.state.toLowerCase() === trek.state.toLowerCase() && t.id !== trek.id
  );

  const visibleRelatedTreks = showAllRelated
    ? relatedTreks
    : relatedTreks.slice(0, 3);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center overflow-y-auto py-10 z-50">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative animate-fadeInUp">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl font-bold"
        >
          ✕
        </button>

        {/* IMAGE */}
        <img
          src={trek.hero_image || trek.imageUrl}
          alt={trek.name}
          className="w-full h-64 object-cover rounded-xl mb-5 shadow-md"
        />

        {/* TITLE + STATE */}
        <div className="mb-3">
          <h2 className="text-3xl font-bold text-brand-dark leading-tight">{trek.name}</h2>
          <p className="text-gray-500 text-lg">{trek.state}</p>
        </div>

        {/* SHORT DESCRIPTION */}
        <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold text-lg text-brand-dark mb-2">
            About {trek.name}
          </h3>
          <p className="text-gray-700 leading-relaxed">
            {trek.short_desc ||
              "Experience the stunning beauty, culture, and adventure this destination offers."}
          </p>
        </div>

        {/* INFO GRID */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          {/* Duration */}
          <div className="p-4 bg-gray-100 rounded-xl shadow-inner">
            <p className="font-semibold text-gray-700">Duration</p>
            <p className="text-gray-900 mt-1">{trek.duration_days}</p>
          </div>

          {/* Departure Days */}
          <div className="p-4 bg-gray-100 rounded-xl shadow-inner">
            <p className="font-semibold text-gray-700">Departure Days</p>
            <p className="text-gray-900 mt-1">{trek.operating_days}</p>
          </div>

          {/* Price */}
          <div className="p-4 bg-gray-100 rounded-xl shadow-inner">
            <p className="font-semibold text-gray-700">Price</p>
            <p className="text-gray-900 mt-1">
              ₹{trek.price_start.toLocaleString()} onwards
            </p>
          </div>

          {/* Operators */}
          <div className="p-4 bg-gray-100 rounded-xl shadow-inner">
            <p className="font-semibold text-gray-700">Operators</p>
            {displayedCompanies.length > 0 ? (
              <>
                <ul className="list-disc ml-4 mt-1 text-gray-900">
                  {displayedCompanies.map((op, i) => (
                    <li key={i}>{op}</li>
                  ))}
                </ul>
                {trek.operators && trek.operators.length > 2 && (
                  <button
                    onClick={() => setShowAllCompanies(!showAllCompanies)}
                    className="mt-2 text-brand-primary font-semibold"
                  >
                    {showAllCompanies ? "View Less..." : "View More..."}
                  </button>
                )}
              </>
            ) : (
              <p className="mt-1 text-gray-500">No operators listed</p>
            )}
          </div>
        </div>

        {/* Trek Points + Activities */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {/* Trek Points */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-brand-dark mb-3">Trek Points</h3>
            {trek.Trek_Points?.length ? (
              <ul className="list-disc pl-5 text-gray-700">
                {trek.Trek_Points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No trek points listed.</p>
            )}
          </div>

          {/* Activities */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm">
            <h3 className="text-lg font-bold text-brand-dark mb-3">Activities</h3>
            {trek.Activites?.length ? (
              <ul className="list-disc pl-5 text-gray-700">
                {trek.Activites.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">No activities listed.</p>
            )}
          </div>
        </div>

        {/* Related Treks (Clickable) */}
        {trek.Related_Treks && trek.Related_Treks.length > 0 ? (
  <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm">
    <h3 className="text-xl font-bold text-brand-dark mb-4">Related Treks</h3>
    <ul className="list-disc pl-5 text-gray-700">
      {trek.Related_Treks.map((relatedName, i) => {
        const relatedTrek = treks.find(
          (t) => t.name.toLowerCase() === relatedName.toLowerCase()
        );
        return (
          <li
            key={i}
            className={`cursor-pointer hover:text-brand-primary transition ${
              relatedTrek ? "underline" : "text-gray-700"
            }`}
            onClick={() =>
              relatedTrek && onViewTrek && onViewTrek(relatedTrek.id)
            }
          >
            {relatedName}
          </li>
        );
      })}
    </ul>
  </div>
) : null}


        {/* Related Treks by State (existing logic) */}
        <div className="mt-8 bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm">
          <h3 className="text-xl font-bold text-brand-dark mb-4">
            More Treks in {trek.state}
          </h3>
          {relatedTreks.length === 0 ? (
            <p className="text-gray-500">No related treks found.</p>
          ) : (
            <div className="space-y-4">
              {visibleRelatedTreks.map((rt) => (
                <div
                  key={rt.id}
                  className="flex items-center justify-between p-3 bg-white rounded-lg shadow hover:shadow-md transition"
                >
                  <div>
                    <p className="font-semibold">{rt.name}</p>
                    <p className="text-sm text-gray-500">{rt.state}</p>
                  </div>
                  <button
                    className="text-brand-primary font-semibold"
                    onClick={() => onViewTrek && onViewTrek(rt.id)}
                  >
                    View
                  </button>
                </div>
              ))}

              {relatedTreks.length > 3 && (
                <button
                  onClick={() => setShowAllRelated(!showAllRelated)}
                  className="text-brand-primary font-semibold mt-2"
                >
                  {showAllRelated ? "Show Less" : `+ ${relatedTreks.length - 3} More`}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrekDetails;
