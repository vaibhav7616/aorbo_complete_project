import React from 'react';
import type { Trek } from '../data/treks';
import { MapPinIcon, ClockIcon, RupeeIcon } from './icons/Icons';

interface HorizontalTrekCardProps {
  trek: Trek;
  onTrekClick: (trekname: string, imageurl: string) => void;
}

const HorizontalTrekCard: React.FC<HorizontalTrekCardProps> = ({ trek, onTrekClick }) => {
  return (
    <div
      className="flex-shrink-0 w-[420px] h-auto bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 snap-center"
    >
      {/* Image */}
      <div className="w-full h-44 overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          src={trek.imageUrl}
          alt={trek.name}
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-3">
        
        {/* Title + Price */}
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-bold text-brand-dark">{trek.name}</h3>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              <MapPinIcon className="h-4 w-4" /> {trek.state}
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-brand-dark flex items-center gap-1">
              <RupeeIcon className="h-4 w-4 text-brand-primary" />
              {trek.price_start.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400">from</p>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-sm text-gray-600 line-clamp-2">
          {trek.short_desc || "A beautiful destination to explore."}
        </p>

        {/* Duration + Days */}
        <div className="flex gap-2 text-xs">
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
            {trek.duration_days}
          </span>
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
            {trek.operating_days}
          </span>
        </div>

        {/* View Details Button */}
        <button
           onClick={() => onTrekClick(trek.id, trek.imageUrl)}
          className="mt-2 w-full bg-brand-primary text-white py-2 rounded-xl font-semibold hover:bg-brand-primary-dark transition"
        >
          View Details
        </button>

      </div>
    </div>
  );
};

export default HorizontalTrekCard;
