const BASE = " http://www.omdbapi.com/?i=tt3896198&apikey=9aadbb9b";

function getApiKey() {
  return import.meta.env.VITE_OMDB_API_KEY || "";
}

async function searchMovies({ query, page = 1, type = "" }) {
  const key = getApiKey();
  if (!key)
    throw new Error(
      "OMDB API key not configured. Set VITE_OMDB_API_KEY in .env"
    );
  const params = new URLSearchParams({
    s: query,
    apikey: key,
    page: String(page),
  });
  if (type) params.set("type", type); // use API type filter
  const res = await fetch(BASE + "?" + params.toString());
  if (!res.ok) throw new Error("Network error while fetching search results");
  const data = await res.json();
  return data;
}

async function getMovieById(id) {
  const key = getApiKey();
  if (!key)
    throw new Error(
      "OMDB API key not configured. Set VITE_OMDB_API_KEY in .env"
    );
  const params = new URLSearchParams({ i: id, apikey: key, plot: "full" });
  const res = await fetch(BASE + "?" + params.toString());
  if (!res.ok) throw new Error("Network error while fetching movie details");
  const data = await res.json();
  return data;
}

export { searchMovies, getMovieById };
