# Movies Search App

This is a Vite + React movie search app that integrates with the OMDB API.

## Features implemented
- Search movies using OMDB API
- Pagination (using page parameter from OMDB)
- Detailed movie view with poster, title, year, genre, plot, ratings, and cast
- Dropdown type filter using OMDB `type` parameter (movie, series, episode). The filter uses API endpoint — it does NOT use JavaScript `filter()` on results.
- Favorites management (stored in localStorage)
- React Router for navigation
- Error handling and user-friendly messages
- Clean, readable code

## Important — Add your OMDB API key
Create a file named `.env` in the project root with this content:

```
VITE_OMDB_API_KEY=your_omdb_api_key_here
```

Replace `your_omdb_api_key_here` with your OMDB API key.

## Install & Run
1. Install dependencies:
```bash
npm install
```
2. Run the dev server:
```bash
npm run dev
```
3. Build:
```bash
npm run build
```
4. Preview production build:
```bash
npm run preview
```

## Notes
- The dropdown filter sends the `type` query parameter to OMDB (e.g. `&type=movie`) so no local array filtering is used.
- If OMDB returns an error or no results, the UI shows appropriate messages.
