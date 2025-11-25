// // src/data/searchIndex.ts
// import { treks } from "./treks";

// export interface SearchItem {
//   trekId: string;        // which trek card to open
//   queryText: string;     // lowercase text for matching
//   displayLabel: string;  // what we show in dropdown
// }

// // Build a flat list of search items
// export const searchItems: SearchItem[] = treks.flatMap((trek) => {
//   const items: SearchItem[] = [];

//   // 1) Main destination
//   items.push({
//     trekId: trek.id,
//     queryText: trek.destination.toLowerCase(),
//     displayLabel: `${trek.destination}, ${trek.state}`,
//   });

//   // 2) Famous places under this trek
//   trek.famousPlaces.forEach((place) => {
//     items.push({
//       trekId: trek.id,
//       queryText: place.toLowerCase(),
//       // 👉 This will make: "Dolphin's Nose (Coonoor, Tamil Nadu)"
//       displayLabel: `${place} (${trek.destination}, ${trek.state})`,
//     });
//   });

//   return items;
// });
