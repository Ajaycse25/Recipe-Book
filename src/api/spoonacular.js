import axios from 'axios';

const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com/recipes';

export const fetchRecipes = async () => {
  const res = await axios.get(`${BASE_URL}/random`, {
    params: {
      number: 12,
      apiKey: API_KEY,
    },
  });
  return res.data.recipes;
};

// Fetch recipe details
export const fetchRecipeDetails = async (id) => {
  const res = await axios.get(`${BASE_URL}/${id}/information`, {
    params: { apiKey: API_KEY },
  });
  return res.data;
};

// Search recipes by name or ingredient
export const searchRecipes = async (query) => {
  const res = await axios.get(`${BASE_URL}/complexSearch`, {
    params: {
      query,
      number: 12,
      apiKey: API_KEY,
      addRecipeInformation: true,
    },
  });
  return res.data.results;
};