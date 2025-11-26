import React, { useState, useRef } from 'react';
import type { Trek } from '../data/treks';
import { treks } from '../data/treks';
import HorizontalTrekCard from './HorizontalTrekCard';
import TrekDetails from "./TrekDetails";

interface ExplorePageProps {
  onTrekClick: (trekname: string, imageurl: string) => void;
}

const ExplorePage: React.FC<ExplorePageProps> = ({ onTrekClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTrek, setSelectedTrek] = useState<Trek | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const allFilterTags = [
    'Adventure', 'Weekend', 'Himalayas', 'Wildlife',
    'Waterfall', 'Monsoon', 'Family', 'Spiritual',
    'Beach', 'Nature', 'Relaxing'
  ];

  // Toggle tag selection
  const handleTagClick = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  // Filter treks by search and tags
  const filteredTreks = treks.filter(trek => {
    const matchesSearch =
      trek.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trek.state.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.length === 0 ||
      trek.tags.some(trekTag => selectedTags.map(s => s.toLowerCase()).includes(trekTag));

    return matchesSearch && matchesTags;
  });

  return (
    <div className="bg-brand-dark px-6 pt-24 pb-10 md:pt-32 min-h-screen">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-white font-display">
          Explore Treks
        </h1>
        <p className="text-lg text-gray-300 mb-6">
          Find treks based on region, difficulty, weather, and your travel style. 
          Choose from weekend escapes, Himalayan expeditions, coastal trails, forest adventures, and more.
        </p>

        {/* SEARCH BAR */}
        <input
          ref={searchRef}
          type="text"
          placeholder="Search by name or state (e.g., Manali, Karnataka)"
          className="w-full p-4 rounded-lg mb-6 bg-gray-900/50 border border-gray-700 placeholder-gray-400 text-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-colors shadow-inner"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />

        {/* FILTER TAGS */}
        <div className="flex flex-wrap gap-3 my-4">
          {allFilterTags.map(tag => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedTags.includes(tag)
                  ? 'bg-gray-600 text-white shadow-md'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* TREK LISTING (HORIZONTAL SCROLL) */}
        <div className="flex overflow-x-auto gap-6 mt-8 pb-4 -mx-6 px-6 snap-x snap-mandatory no-scrollbar">
          {filteredTreks.length > 0 ? (
            filteredTreks.map(trek => (
              <HorizontalTrekCard
  key={trek.id}
  trek={trek}
  onTrekClick={() => setSelectedTrek(trek)}
/>


            ))
          ) : (
            <div className="w-full text-center py-16 bg-gray-800/50 rounded-xl flex-shrink-0">
              <p className="text-white text-lg font-semibold">No Treks Found</p>
              <p className="text-gray-400 mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* TREK DETAILS MODAL */}
      {selectedTrek && (
        <TrekDetails
          trek={selectedTrek}
          onClose={() => setSelectedTrek(null)}
          onViewTrek={(id) => {
            const nextTrek = treks.find((t) => t.id === id);
            if (nextTrek) setSelectedTrek(nextTrek);
          }}
        />
      )}
    </div>
  );
};

export default ExplorePage;
