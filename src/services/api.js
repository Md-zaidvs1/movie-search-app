const API_KEY = "688cb5f7";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query, page = 1, type = "") => {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}&type=${type}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error("Failed to fetch movies");
  }
};

export const getMovieDetails = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error("Failed to fetch movie details");
  }
};