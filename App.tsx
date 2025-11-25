// src/App.tsx
import React, { useState } from 'react';
import AboutPage from './components/AboutPage';
import AppPromo from './components/AppPromo';
import ExplorePage from './components/ExplorePage';
import FeaturedDestinations from './components/FeaturedDestinations';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import InspirationPage from './components/InspirationPage';
import SearchResults from './components/SearchResults';
import TripStyles from './components/TripStyles';
import TripStylesPage from './components/TripStylesPage';
import WhyUs from './components/WhyUs';

import type { Trek } from './data/treks';
import { treks } from './data/treks';


console.log(treks[0].destination);  // Expect: "Coonoor"


export type Page = 'home' | 'explore' | 'styles' | 'inspiration' | 'about';

type SearchResultDetails = {
  brief: string;
  price_start?: number;
  currency?: string;
  operators?: string[];
  state?: string;
  duration_days?: string;
  operating_days?: string;
  short_desc?: string;
  Trek_Points?: string[];
  Activites?: string[];
  Related_Treks?: string[];
};


type SearchResult = {
  image: string;
  details: SearchResultDetails | null;
  related: Trek[];
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cache, setCache] = useState<Map<string, SearchResult>>(new Map());
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  const navigateTo = (page: Page, payload?: any) => {
    setCurrentPage(page);

    if (page === 'styles') {
      setSelectedStyle(payload ?? null);
    } else {
      setSelectedStyle(null);
    }

    setSearchResults(null);
    window.scrollTo(0, 0);
  };

  const handleSearch = async (searchTerm: string, imageUrl?: string) => {
    if (!searchTerm || isSearching) return;

    setSearchQuery(searchTerm);
    setSearchError(null);
    window.scrollTo(0, 0);

    if (cache.has(searchTerm)) {
      setSearchResults(cache.get(searchTerm)!);
      return;
    }

    setIsSearching(true);
    setSearchResults({ image: imageUrl || '', details: null, related: [] });

    try {
      const q = searchTerm.trim().toLowerCase();

      const textFor = (t: any) =>
        [
          t?.name,
          t?.state,
          t?.location,
          Array.isArray(t?.tags) ? t.tags.join(' ') : t?.tags,
          t?.description,
          t?.highlights && Array.isArray(t.highlights) ? t.highlights.join(' ') : t?.highlights,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();

      const readImage = (t: any) => {
        if (!t) return '';
        const candidates = ['image', 'img', 'imageUrl', 'photo', 'thumbnail', 'src', 'url'];
        for (const k of candidates) {
          if (t[k]) return t[k];
        }
        if (t.media?.image) return t.media.image;
        if (Array.isArray(t.images) && t.images.length) return t.images[0];
        if (Array.isArray(t.photos) && t.photos.length) return t.photos[0];
        return '';
      };

      const directMatches = treks.filter((t: any) => textFor(t).includes(q));

      if (directMatches.length > 0) {
        const exactCandidate = directMatches.find((t: any) => (t.name ?? '').toLowerCase() === q);
        const exact = exactCandidate ?? directMatches[0]!;

        const details: SearchResultDetails = {
  brief: exact.short_desc || `${exact.name} — a beautiful destination.`,
  price_start: exact.price_start,
  currency: exact.currency ?? 'INR',
  operators: exact.operators ?? [],
  state: exact.state,
  duration_days: exact.duration_days,
  operating_days: exact.operating_days,
  short_desc: exact.short_desc,
  Trek_Points: exact.Trek_Points ?? [],
  Activites: exact.Activites ?? [],
  Related_Treks: exact.Related_Treks ?? [],
};


        const pickedImage = imageUrl ?? readImage(exact) ?? readImage(directMatches[0]!) ?? '';

        const result: SearchResult = {
          image: pickedImage || '',
          details,
          related: directMatches,
        };

        setCache(prev => new Map(prev).set(searchTerm, result));
        setSearchResults(result);
        return;
      }

      const tokens = q.split(/\s+/).filter(Boolean);
      const scored = treks
        .map((t: any) => {
          const txt = textFor(t);
          let score = 0;
          for (const tok of tokens) {
            if (txt.includes(tok)) score += 2;
            if (txt.startsWith(tok)) score += 1;
          }
          return { trek: t, score };
        })
        .filter((x: any) => x.score > 0)
        .sort((a: any, b: any) => b.score - a.score);

      if (scored.length > 0) {
        const related = scored.map((s: any) => s.trek);
        const primary = related[0];

       const details: SearchResultDetails = {
  brief: primary.short_desc || `${primary.name} — a beautiful destination.`,
  price_start: primary.price_start,
  currency: primary.currency ?? 'INR',
  operators: primary.operators ?? [],
  state: primary.state,
  duration_days: primary.duration_days,
  operating_days: primary.operating_days,
  short_desc: primary.short_desc,
  Trek_Points: primary.Trek_Points ?? [],
  Activites: primary.Activites ?? [],
  Related_Treks: primary.Related_Treks ?? [],
};


        const pickedImage = imageUrl ?? readImage(primary) ?? readImage(related[0]) ?? '';

        const result: SearchResult = {
          image: pickedImage || '',
          details,
          related,
        };

        setCache(prev => new Map(prev).set(searchTerm, result));
        setSearchResults(result);
        return;
      }

      const firstToken = tokens[0] ?? '';
      const suggestions = treks
        .map((t: any) => ({ t, name: ((t.name ?? '') as string).toLowerCase() }))
        .sort((a: any, b: any) => {
          const aScore = a.name.startsWith(firstToken) ? 2 : a.name.includes(firstToken) ? 1 : 0;
          const bScore = b.name.startsWith(firstToken) ? 2 : b.name.includes(firstToken) ? 1 : 0;
          if (bScore !== aScore) return bScore - aScore;
          return a.name.localeCompare(b.name);
        })
        .slice(0, 6)
        .map((x: any) => x.t);

      const suggestionDetails: SearchResultDetails = {
        brief: `Oops! We couldn't find an exact match for "${searchTerm}". Try a different name.`,
      };

      const pickedImage = imageUrl ?? (suggestions[0] ? readImage(suggestions[0]) : '') ?? '';

      const result: SearchResult = {
        image: pickedImage || '',
        details: suggestionDetails,
        related: suggestions,
      };

      setCache(prev => new Map(prev).set(searchTerm, result));
      setSearchResults(result);
    } catch (err) {
      console.error('Local search failed:', err);
      setSearchError('Something went wrong while searching. Try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const closeSearch = () => {
    setSearchResults(null);
    setSearchError(null);
    setSearchQuery('');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'explore':
        return <ExplorePage onTrekClick={handleSearch} />;

      case 'styles':
        return (
          <TripStylesPage
            onNavigate={navigateTo}
            selectedStyle={selectedStyle}
            onTrekClick={handleSearch}   // ✅ ADDED — IMPORTANT
          />
        );

      case 'inspiration':
        return <InspirationPage />;

      case 'about':
        return <AboutPage />;

      case 'home':
      default:
        return (
          <>
            <Hero onSearch={handleSearch} isSearching={isSearching} />
            <FeaturedDestinations onTrekClick={handleSearch} initialCount={8} />
            <TripStyles onNavigate={navigateTo} />
            <WhyUs />
            <AppPromo />
          </>
        );
    }
  };

  return (
    <div className="bg-white text-brand-dark font-sans antialiased">
      <Header onNavigate={navigateTo} currentPage={currentPage} />
      <main>
        {searchResults ? (
          <SearchResults
            results={searchResults}
            error={searchError}
            onClose={closeSearch}
            searchTerm={searchQuery}
          />
        ) : (
          renderContent()
        )}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
};

export default App;
