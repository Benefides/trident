import { CATEGORIES, PRODUCTS } from '../data/catalog.js';

/*
  The only way pages read the catalogue. When the site moves to e-commerce,
  point these functions at the shop backend (Shopify, Medusa, your own API)
  and keep the same return shapes; the pages do not need to change.
*/

export const getCategories = ({ storage } = {}) =>
  storage ? CATEGORIES.filter((c) => c.storage === storage) : CATEGORIES;

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug) || null;

export const getProducts = ({ category, brand } = {}) =>
  PRODUCTS.filter((p) => (!category || p.category === category) && (!brand || p.brand === brand));

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug) || null;

export const productPath = (product) => `/products/${product.slug}`;
export const categoryPath = (category) => `/products?category=${category.slug}`;
