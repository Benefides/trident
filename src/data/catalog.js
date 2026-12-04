import whitePuttu from '../assets/products/whiteputtu.jpg';
import brownPuttu from '../assets/products/brownputtu.jpg';
import idiyappam from '../assets/products/idiyappam.jpg';
import kozhukatta from '../assets/products/kozhukatta.jpg';
import kumbilappam from '../assets/products/kumbilappam.jpg';
import porotta from '../assets/products/porotta.jpg';
import coconut from '../assets/products/coconut.jpg';
import showcaseDoubleHorse from '../assets/showcase/dh-range.jpg';
import showcaseBrahmins from '../assets/showcase/brahmins.jpg';
import showcaseAboutMain from '../assets/showcase/about-a.jpg';
import showcaseAboutSmall from '../assets/showcase/about-b.jpg';
import showcaseWallA from '../assets/showcase/wall-a.jpg';
import showcaseWallB from '../assets/showcase/wall-b.jpg';

export const IMAGES = { whitePuttu, brownPuttu, idiyappam, kozhukatta, kumbilappam, porotta, coconut };

// Group shots composed from the pack photos. The walls (rows of small packs) are for
// banners and bands, where text sits on top; the others are for framed images.
export const SHOWCASE = {
  doubleHorse: showcaseDoubleHorse,
  brahmins: showcaseBrahmins,
  appamPodi: showcaseAboutMain,
  fishMasala: showcaseAboutSmall,
  wall: showcaseWallA,
  wallAlt: showcaseWallB,
};

// Brand pack shots, 800×600 on white, named after the product slug.
const PHOTOS = import.meta.glob('../assets/products/*.jpg', { eager: true, import: 'default' });
const photo = (slug) => PHOTOS[`../assets/products/${slug}.jpg`];

/*
  The catalogue. Pages never import this file directly — they go through
  src/lib/catalog.js, so it can later be swapped for a shop backend.

  Category: slug (used in URLs, never change it once live), name, storage
  ('frozen' | 'ambient'), text, brands, icon, color, image (optional).
  Product: slug (its URL: /products/<slug>), name, brand, category (a category
  slug), desc, packSize (null when not yet confirmed), image, packShot (true for
  a product photo on white rather than a styled photo). For the online
  shop, add sku, price and caseSize here; anything without a price stays
  enquiry-only.
*/

export const CATEGORIES = [
  { slug: 'frozen-seafood', name: 'Frozen Seafood', storage: 'frozen', icon: 'fish', color: 'blue', text: 'Frozen fish and seafood for grocery freezers and restaurant kitchens.', brands: '[ADD BRANDS]' },
  { slug: 'frozen-vegetables', name: 'Frozen Vegetables', storage: 'frozen', icon: 'carrot', color: 'green', text: 'Cleaned, cut and frozen vegetables for everyday Indian cooking.', brands: '[ADD BRANDS]' },
  { slug: 'frozen-kerala-favourites', name: 'Frozen South Indian Favourites', storage: 'frozen', icon: 'snowflake', color: 'red', text: 'Breakfasts, breads, sweets and grated coconut — heat and serve.', brands: 'Tasty Eats', image: porotta },
  { slug: 'spices-masalas', name: 'Spices & Masalas', storage: 'ambient', icon: 'flame', color: 'red', text: 'Curry masalas, chilli and coriander powders, tamarind and kudampuli.', brands: 'Double Horse, Eastern' },
  { slug: 'rice-grains', name: 'Rice, Flours & Grains', storage: 'ambient', icon: 'grain', color: 'green', text: 'Matta and Jaya rice, puttu podi, appam and idiyappam flours, rava, aval and vermicelli.', brands: 'Double Horse, Triveni Grains' },
  { slug: 'snacks', name: 'Snacks & Chips', storage: 'ambient', icon: 'bag', color: 'blue', text: 'Banana chips, mixtures, murukku, peanuts and pappad.', brands: 'Brahmins, Double Horse' },
  { slug: 'pickles-condiments', name: 'Pickles & Condiments', storage: 'ambient', icon: 'jar', color: 'ink', text: 'South Indian mango, lime, garlic, fish and prawn pickles, plus ginger garlic pastes.', brands: 'Double Horse' },
  { slug: 'payasam-sweets', name: 'Payasam & Sweets', storage: 'ambient', icon: 'star', color: 'ink', text: 'Palada, parippu and vermicelli payasam mixes, rice ada and jaggery.', brands: 'Double Horse' },
  { slug: 'coconut-oils', name: 'Coconut & Oils', storage: 'ambient', icon: 'coconut', color: 'red', text: 'Coconut products and cooking oils, the base of South Indian cuisine.', brands: '[ADD BRANDS]' },
  { slug: 'ayurveda-wellness', name: 'Ayurveda & Wellness', storage: 'ambient', icon: 'leaf', color: 'green', text: 'Ayurvedic massage oils, arishtams, hair oil and herbal powders.', brands: 'Kalan Ayurveda, KPN Ayurvedics' },
];

const FROZEN = [
  { slug: 'malabar-porotta', name: 'Malabar Porotta', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Family pack · 12 hand-made pieces', packSize: '908 g', image: porotta },
  { slug: 'white-puttu', name: 'White Puttu', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice cake · Heat & eat', packSize: '350 g', image: whitePuttu },
  { slug: 'brown-puttu', name: 'Brown Puttu', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice cake · Heat & eat', packSize: '350 g', image: brownPuttu },
  { slug: 'brown-idiyappam', name: 'Brown Idiyappam', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Steamed rice noodle · Heat & eat', packSize: '400 g', image: idiyappam },
  { slug: 'kozhukatta', name: 'Kozhukatta', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Sweet rice dumplings · Heat & eat', packSize: '400 g', image: kozhukatta },
  { slug: 'kumbilappam', name: 'Kumbilappam', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Jackfruit dumplings · Heat & eat', packSize: '400 g', image: kumbilappam },
  { slug: 'grated-coconut', name: 'Grated Coconut', brand: 'Tasty Eats', category: 'frozen-kerala-favourites', desc: 'Hand grated · Frozen fresh', packSize: '454 g', image: coconut },
];

// Brand pack shots. Each image is src/assets/products/<slug>.jpg.
const PACKED = [
  // Double Horse
  { slug: 'dh-chicken-masala', name: 'Chicken Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for chicken curry', packSize: '140 g' },
  { slug: 'dh-meat-masala', name: 'Meat Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for meat curries', packSize: '140 g' },
  { slug: 'dh-fish-masala', name: 'Fish Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for fish curry and fry', packSize: '140 g' },
  { slug: 'dh-egg-roast-masala', name: 'Egg Roast Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for South Indian egg roast', packSize: '140 g' },
  { slug: 'dh-vegetable-masala', name: 'Vegetable Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for vegetable curries', packSize: '140 g' },
  { slug: 'dh-sambar-powder', name: 'Sambar Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for sambar', packSize: '140 g' },
  { slug: 'dh-rasam-powder', name: 'Rasam Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for rasam', packSize: '140 g' },
  { slug: 'dh-biryani-masala', name: 'Biryani Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice blend for biryani', packSize: '80 g' },
  { slug: 'dh-garam-masala', name: 'Garam Masala', brand: 'Double Horse', category: 'spices-masalas', desc: 'Whole-spice blend', packSize: '80 g' },
  { slug: 'dh-pickle-powder', name: 'Pickle Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Spice mix for home-made pickles', packSize: '140 g' },
  { slug: 'dh-chilli-powder', name: 'Premium Chilli Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Ground red chilli', packSize: '500 g' },
  { slug: 'dh-kashmiri-chilli-powder', name: 'Premium Kashmiri Chilli Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Mild chilli for colour', packSize: '100 g' },
  { slug: 'dh-coriander-powder', name: 'Premium Coriander Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Ground coriander seed', packSize: '500 g' },
  { slug: 'dh-pepper-powder', name: 'Pepper Powder', brand: 'Double Horse', category: 'spices-masalas', desc: 'Ground black pepper', packSize: '50 g' },
  { slug: 'dh-kudampuli', name: 'Kudampuli (Garcinia Cambogia)', brand: 'Double Horse', category: 'spices-masalas', desc: 'Black tamarind for South Indian fish curry', packSize: '100 g' },
  { slug: 'dh-indian-tamarind', name: 'Indian Tamarind', brand: 'Double Horse', category: 'spices-masalas', desc: 'Seedless tamarind block', packSize: '200 g · 500 g · 1 kg' },
  { slug: 'dh-cut-mango-pickle', name: 'Cut Mango Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'South Indian-style mango pickle', packSize: '400 g · 400 g + 100 g free' },
  { slug: 'dh-tender-mango-pickle', name: 'Tender Mango Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Whole tender mango (kadumanga) pickle', packSize: '400 g' },
  { slug: 'dh-lime-pickle', name: 'Lime Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Spicy South Indian lime pickle', packSize: '400 g' },
  { slug: 'dh-white-lime-pickle', name: 'White Lime Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Lime pickle without chilli colour', packSize: '400 g' },
  { slug: 'dh-hot-sweet-lime-pickle', name: 'Hot & Sweet Lime Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Sweet and spicy lime pickle', packSize: '400 g' },
  { slug: 'dh-garlic-pickle', name: 'Garlic Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'South Indian-style garlic pickle', packSize: '400 g' },
  { slug: 'dh-ginger-pickle', name: 'Ginger Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'South Indian-style ginger pickle', packSize: '400 g' },
  { slug: 'dh-dates-pickle', name: 'Dates Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Sweet and tangy dates pickle', packSize: '400 g' },
  { slug: 'dh-fish-pickle', name: 'Fish Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'South Indian-style fish pickle', packSize: '400 g' },
  { slug: 'dh-prawn-pickle', name: 'Prawn Pickle', brand: 'Double Horse', category: 'pickles-condiments', desc: 'South Indian-style prawn pickle', packSize: '400 g' },
  { slug: 'dh-garlic-paste', name: 'Garlic Paste', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Ready-to-cook paste · Spout pouch', packSize: '200 g' },
  { slug: 'dh-ginger-garlic-paste', name: 'Ginger Garlic Paste', brand: 'Double Horse', category: 'pickles-condiments', desc: 'Ready-to-cook paste · Spout pouch', packSize: '200 g' },
  { slug: 'dh-palakkadan-matta-rice', name: 'Palakkadan Matta Rice', brand: 'Double Horse', category: 'rice-grains', desc: 'South Indian red rice (unda matta)', packSize: '5 kg · 10 kg' },
  { slug: 'dh-jaya-rice', name: 'Jaya Rice', brand: 'Double Horse', category: 'rice-grains', desc: 'Everyday white rice', packSize: '5 kg · 10 kg' },
  { slug: 'dh-jeerakasala-rice', name: 'Jeerakasala Rice', brand: 'Double Horse', category: 'rice-grains', desc: 'Short-grain aromatic rice for biryani', packSize: '5 kg' },
  { slug: 'dh-appam-idiyappam-pathiri-podi', name: 'Appam Idiyappam Pathiri Podi', brand: 'Double Horse', category: 'rice-grains', desc: 'Roasted rice flour', packSize: '1 kg' },
  { slug: 'dh-white-puttu-podi', name: 'White Puttu Podi', brand: 'Double Horse', category: 'rice-grains', desc: 'Rice flour for soft puttu', packSize: '1 kg' },
  { slug: 'dh-wheat-puttu-podi', name: 'Wheat Puttu Podi', brand: 'Double Horse', category: 'rice-grains', desc: 'Wheat flour for puttu', packSize: '500 g' },
  { slug: 'dh-corn-puttu-podi', name: 'Corn Puttu Podi', brand: 'Double Horse', category: 'rice-grains', desc: 'Corn flour for puttu', packSize: '500 g' },
  { slug: 'dh-ragi-puttu-podi', name: 'Ragi Puttu Podi', brand: 'Double Horse', category: 'rice-grains', desc: 'Finger millet flour for puttu', packSize: '500 g' },
  { slug: 'dh-easy-idiyappam-powder', name: 'Easy Idiyappam Powder', brand: 'Double Horse', category: 'rice-grains', desc: 'Rice flour for idiyappam', packSize: '1 kg' },
  { slug: 'dh-easy-palappam-mix', name: 'Easy Palappam Mix', brand: 'Double Horse', category: 'rice-grains', desc: 'Batter mix for palappam and vellayappam', packSize: '1 kg' },
  { slug: 'dh-easy-pathiri-powder', name: 'Easy Pathiri Powder', brand: 'Double Horse', category: 'rice-grains', desc: 'Rice flour for pathiri', packSize: '1 kg' },
  { slug: 'dh-rice-flour-modak', name: 'Rice Flour (Modak Flour)', brand: 'Double Horse', category: 'rice-grains', desc: 'Fine white rice flour', packSize: '500 g' },
  { slug: 'dh-roasted-ragi-powder', name: 'Roasted Ragi Powder', brand: 'Double Horse', category: 'rice-grains', desc: 'Roasted finger millet flour', packSize: '1 kg' },
  { slug: 'dh-double-roasted-rava', name: 'Double Roasted Rava', brand: 'Double Horse', category: 'rice-grains', desc: 'Roasted semolina for upma', packSize: '500 g · 1 kg' },
  { slug: 'dh-chakki-fresh-atta', name: 'Chakki Fresh Atta', brand: 'Double Horse', category: 'rice-grains', desc: 'Whole wheat flour for chapati', packSize: '5 kg' },
  { slug: 'dh-broken-wheat', name: 'Broken Wheat', brand: 'Double Horse', category: 'rice-grains', desc: 'Cracked wheat', packSize: '500 g' },
  { slug: 'dh-red-aval', name: 'Red Aval (Poha)', brand: 'Double Horse', category: 'rice-grains', desc: 'Red rice flakes', packSize: '500 g' },
  { slug: 'dh-white-aval', name: 'White Aval (Poha)', brand: 'Double Horse', category: 'rice-grains', desc: 'White rice flakes', packSize: '500 g' },
  { slug: 'dh-red-aval-thick', name: 'Red Aval Thick', brand: 'Double Horse', category: 'rice-grains', desc: 'Thick red rice flakes', packSize: '500 g' },
  { slug: 'dh-white-aval-thick', name: 'White Aval Thick', brand: 'Double Horse', category: 'rice-grains', desc: 'Thick white rice flakes', packSize: '400 g' },
  { slug: 'dh-roasted-vermicelli', name: 'Roasted Vermicelli', brand: 'Double Horse', category: 'rice-grains', desc: 'Short roasted vermicelli', packSize: '200 g' },
  { slug: 'dh-long-vermicelli', name: 'Long Vermicelli', brand: 'Double Horse', category: 'rice-grains', desc: 'Long wheat vermicelli', packSize: '400 g' },
  { slug: 'dh-instant-idiyappam', name: '2 Minute Instant Idiyappam', brand: 'Double Horse', category: 'rice-grains', desc: 'Ready in 2 minutes · 14 pieces', packSize: '200 g' },
  { slug: 'dh-pappad', name: 'Pappad', brand: 'Double Horse', category: 'snacks', desc: 'South Indian pappadam, fry and serve', packSize: '100 g' },
  { slug: 'dh-palada-payasam-mix', name: 'Palada Payasam Mix', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Dessert mix, ready in 30 minutes', packSize: '300 g' },
  { slug: 'dh-rice-palada-payasam-mix', name: 'Rice Palada Payasam Mix', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Rice ada for palada payasam', packSize: '300 g' },
  { slug: 'dh-rice-palada', name: 'Rice Palada', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Rice ada flakes for payasam', packSize: '200 g' },
  { slug: 'dh-instant-sadya-palada', name: 'Instant Sadya Palada Payasam Mix', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Instant dessert mix', packSize: '200 g' },
  { slug: 'dh-instant-parippu-pradhaman', name: 'Instant Parippu Pradhaman', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Lentil payasam mix, ready in 10 minutes', packSize: '200 g' },
  { slug: 'dh-vermicelli-kheer-mix', name: 'Vermicelli Kheer Mix', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Semiya payasam mix', packSize: '300 g' },
  { slug: 'dh-jaggery-powder', name: 'Jaggery Powder', brand: 'Double Horse', category: 'payasam-sweets', desc: 'Powdered cane jaggery', packSize: '400 g' },

  // Brahmins
  { slug: 'br-banana-chips-salted', name: 'Banana Chips Salted', brand: 'Brahmins', category: 'snacks', desc: 'South Indian banana chips · No palm oil', packSize: '150 g' },
  { slug: 'br-banana-chips-salt-pepper', name: 'Banana Chips Salt & Pepper', brand: 'Brahmins', category: 'snacks', desc: 'South Indian banana chips · No palm oil', packSize: '150 g' },
  { slug: 'br-tapioca-sticks', name: 'Tapioca Sticks', brand: 'Brahmins', category: 'snacks', desc: 'Crunchy tapioca snack · No palm oil', packSize: '150 g' },
  { slug: 'br-bombay-mixture', name: 'Bombay Mixture', brand: 'Brahmins', category: 'snacks', desc: 'Savoury mixture · No palm oil', packSize: '150 g' },
  { slug: 'br-boondi-mixture', name: 'Boondi Mixture', brand: 'Brahmins', category: 'snacks', desc: 'Savoury mixture · No palm oil', packSize: '150 g' },
  { slug: 'br-cornflakes-mixture', name: 'Cornflakes Mixture', brand: 'Brahmins', category: 'snacks', desc: 'Savoury mixture · No palm oil', packSize: '150 g' },
  { slug: 'br-kara-boondi', name: 'Kara Boondi', brand: 'Brahmins', category: 'snacks', desc: 'Spicy boondi · No palm oil', packSize: '150 g' },
  { slug: 'br-butter-murukku', name: 'Butter Murukku', brand: 'Brahmins', category: 'snacks', desc: 'Teatime murukku · No palm oil', packSize: '150 g' },
  { slug: 'br-ring-murukku', name: 'Ring Murukku', brand: 'Brahmins', category: 'snacks', desc: 'Kodubale rings · No palm oil', packSize: '150 g' },
  { slug: 'br-masala-twister', name: 'Masala Twister', brand: 'Brahmins', category: 'snacks', desc: 'Ribbon pakoda · No palm oil', packSize: '150 g' },
  { slug: 'br-masala-pappadavada', name: 'Masala Pappadavada (Nippattu)', brand: 'Brahmins', category: 'snacks', desc: 'Crisp masala crackers · No palm oil', packSize: '150 g' },
  { slug: 'br-moong-dal', name: 'Moong Dal', brand: 'Brahmins', category: 'snacks', desc: 'Fried green gram · No palm oil', packSize: '150 g' },
  { slug: 'br-coated-peanuts', name: 'Coated Peanuts', brand: 'Brahmins', category: 'snacks', desc: 'Spiced coated peanuts · No palm oil', packSize: '150 g' },
  { slug: 'br-salted-peanuts', name: 'Salted Peanuts', brand: 'Brahmins', category: 'snacks', desc: 'Roasted salted peanuts', packSize: '150 g' },
  { slug: 'br-peanut-chikki', name: 'Peanut Chikki', brand: 'Brahmins', category: 'snacks', desc: 'Peanut brittle made with jaggery', packSize: null },

  // Kalan Ayurveda
  { slug: 'ka-murivenna', name: 'Murivenna', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-karpooradi-thailam', name: 'Karpooradi Thailam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-kottamchukkadi-thailam', name: 'Kottamchukkadi Thailam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-pinda-thailam', name: 'Pinda Thailam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-sahacharadi-thailam', name: 'Sahacharadi Thailam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-dhanwantharam-kuzhambu', name: 'Dhanwantharam Kuzhambu', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic massage oil', packSize: '200 ml' },
  { slug: 'ka-neelibhringadi-hair-oil', name: 'Neelibhringadi Hair Oil', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Coconut oil based hair oil', packSize: '200 ml' },
  { slug: 'ka-castor-oil', name: 'Castor Oil', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Pure castor oil', packSize: null },
  { slug: 'ka-neem-oil', name: 'Neem Oil', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Pure neem oil', packSize: null },
  { slug: 'ka-dasamoolarishtam', name: 'Dasamoolarishtam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic dietary supplement', packSize: null },
  { slug: 'ka-jeerakarishtam', name: 'Jeerakarishtam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Ayurvedic dietary supplement', packSize: null },
  { slug: 'ka-dahashamani', name: 'Dahashamani', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Herbal dietary supplement', packSize: null },
  { slug: 'ka-pathimugham', name: 'Pathimugham (Sappan Wood)', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Herbal dietary supplement', packSize: null },
  { slug: 'ka-chukku-kappi', name: 'Chukku Kappi (Ginger Coffee)', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Dry ginger coffee', packSize: null },
  { slug: 'ka-musk-turmeric', name: 'Kasturi Manjal (Musk Turmeric)', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Pure musk turmeric powder', packSize: null },
  { slug: 'ka-rasnadi-choornam', name: 'Rasnadi Choornam', brand: 'Kalan Ayurveda', category: 'ayurveda-wellness', desc: 'Head & scalp powder', packSize: null },
];

export const PRODUCTS = [
  ...FROZEN,
  ...PACKED.map((p) => ({ ...p, image: photo(p.slug), packShot: true })),
];
