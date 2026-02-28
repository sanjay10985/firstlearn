// src/services/api.js

/**
 * Replace this with your actual Directus API local network IP or production URL.
 * Example local device: http://192.168.1.5:8055
 * Example production: https://api.myfirstlearn.com
 */
const API_BASE_URL = 'https://5d96-103-85-8-212.ngrok-free.app'; 

/**
 * Fetches all active Categories from Directus
 */
export const fetchCategories = async () => {
  try {
    // We only fetch active categories to display on the Home screen
    const response = await fetch(`${API_BASE_URL}/items/categories?filter[is_active][_eq]=true`);
    const json = await response.json();
    console.log("data",json.data);
    
    return json.data || [];
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};

/**
 * Fetches all Items that belong to a specific Category ID
 * Directus uses relational querying. If Items have a `category` field pointing to Categories:
 */
export const fetchCategoryItems = async (categoryId) => {
  try {
    // Assuming the Items table has a relational 'category' field matching the Category UUID
    const response = await fetch(`${API_BASE_URL}/items/items?filter[category][_eq]=${categoryId}`);
    const json = await response.json();
    return json.data || [];
  } catch (error) {
    console.error("Error fetching category items:", error);
    return [];
  }
};
