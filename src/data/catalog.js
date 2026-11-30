import whitePuttu from '../assets/products/whiteputtu.jpg';
import brownPuttu from '../assets/products/brownputtu.jpg';
import idiyappam from '../assets/products/idiyappam.jpg';
import kozhukatta from '../assets/products/kozhukatta.jpg';
import kumbilappam from '../assets/products/kumbilappam.jpg';
import porotta from '../assets/products/porotta.jpg';
import coconut from '../assets/products/coconut.jpg';

export const IMAGES = { whitePuttu, brownPuttu, idiyappam, kozhukatta, kumbilappam, porotta, coconut };

/*
  The catalogue. Pages never import this file directly — they go through
  src/lib/catalog.js, so it can later be swapped for a shop backend.

  Category: slug (used in URLs, never change it once live), name, storage
  ('frozen' | 'ambient'), text, brands, icon, color, image (optional).
  Product: slug (its URL: /products/<slug>), name, brand, category (a category
  slug), desc, packSize, image. For the online shop, add sku, price and
  caseSize here; anything without a price stays enquiry-only.
*/

export const CATEGORIES = [
  { slug: 'frozen-seafood', name: 'Frozen Seafood', storage: 'frozen', icon: 'fish', color: 'blue', text: 'Frozen fish and seafood for grocery freezers and restaurant kitchens.', brands: '[ADD BRANDS]' },
  { slug: 'frozen-vegetables', name: 'Frozen Vegetables', storage: 'frozen', icon: 'carrot', color: 'green', text: 'Cleaned, cut and frozen vegetables for everyday Indian cooking.', brands: '[ADD BRANDS]' },
  { slug: 'frozen-kerala-favourites', name: 'Frozen Kerala Favourites', storage: 'frozen', icon: 'snowflake', color: 'red', text: 'Breakfasts, breads, sweets and grated coconut — heat and serve.', brands: 'Tasty Eats', image: porotta },
  { slug: 'spices-masalas', name: 'Spices & Masalas', storage: 'ambient', icon: 'flame', color: 'red', text: 'Powders, blends and whole spices for home kitchens and restaurants.', brands: 'Double Horse, Eastern, [ADD BRANDS]' },
  { slug: 'rice-grains', name: 'Rice & Grains', storage: 'ambient', icon: 'grain', color: 'green', text: 'Kerala rice varieties, flours and grains for everyday cooking.', brands: 'Double Horse, Triveni Grains, [ADD BRANDS]' },
  { slug: 'snacks', name: 'Snacks & Chips', storage: 'ambient', icon: 'bag', color: 'blue', text: 'Banana chips, mixtures and teatime snacks from Kerala.', brands: '[ADD BRANDS]' },
  { slug: 'pickles-condiments', name: 'Pickles & Condiments', storage: 'ambient', icon: 'jar', color: 'ink', text: 'Traditional pickles, chutneys and ready mixes.', brands: 'Double Horse, [ADD BRANDS]' },
  { slug: 'coconut-oils', name: 'Coconut & Oils', storage: 'ambient', icon: 'coconut', color: 'red', text: 'Coconut products and cooking oils, the base of Kerala cuisine.', brands: '[ADD BRANDS]' },
  { slug: 'ayurveda-wellness', name: 'Ayurveda & Wellness', storage: 'ambient', icon: 'leaf', color: 'green', text: 'Traditional Ayurvedic preparations and wellness products.', brands: 'Kalan Ayurveda, KPN Ayurvedics' },
];

export const PRODUCTS = [
  { slug: 'malabar-porotta', name: 'Malabar Porotta', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Family pack · 12 hand-made pieces', packSize: '908 g', image: porotta },
  { slug: 'white-puttu', name: 'White Puttu', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice cake · Heat & eat', packSize: '350 g', image: whitePuttu },
  { slug: 'brown-puttu', name: 'Brown Puttu', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice cake · Heat & eat', packSize: '350 g', image: brownPuttu },
  { slug: 'brown-idiyappam', name: 'Brown Idiyappam', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice noodle · Heat & eat', packSize: '400 g', image: idiyappam },
  { slug: 'kozhukatta', name: 'Kozhukatta', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Sweet rice dumplings · Heat & eat', packSize: '400 g', image: kozhukatta },
  { slug: 'kumbilappam', name: 'Kumbilappam', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Jackfruit dumplings · Heat & eat', packSize: '400 g', image: kumbilappam },
  { slug: 'grated-coconut', name: 'Grated Coconut', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Hand grated · Frozen fresh', packSize: '454 g', image: coconut },
];
