import React from "react";
import { ClockIcon, RupeeIcon, CalendarIcon, MapPinIcon } from "./icons/Icons";
import type { Trek } from "../data/treks";

const PLACEHOLDER_IMAGE = "/assets/_/assets/conoor.png";

interface TrekCardProps {
  trek: Trek;
  onClick: () => void;
}

const TrekCard: React.FC<TrekCardProps> = ({ trek, onClick }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">

      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <img
          src={trek.imageUrl || PLACEHOLDER_IMAGE}
          alt={trek.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Top Left Tag */}
        <p className="absolute top-3 left-3 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow">
          {trek.state}
        </p>
      </div>

      {/* Content */}
      <div className="p-5">

        {/* Name + Price */}
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-900 leading-tight">
            {trek.name}
          </h3>

          <div className="text-right">
            <span className="flex items-center text-brand-dark font-semibold">
              <RupeeIcon className="h-4 w-4 text-brand-primary mr-1" />
              {trek.price_start}
            </span>
            <p className="text-xs text-gray-400">/ person</p>
          </div>
        </div>

        {/* Duration + Days */}
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700 font-medium">
            {trek.duration_days}
          </span>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700 font-medium">
            {trek.operating_days}
          </span>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 my-4"></div>

        {/* View Button */}
        <button
          onClick={onClick}
          className="w-full bg-brand-primary text-white py-2.5 rounded-xl font-semibold hover:bg-brand-primary-dark transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default TrekCard;
