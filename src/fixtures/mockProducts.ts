import type { ProductCandidate } from '@/domain/cart/types';

export const mockProducts = [
  { productId: 'product_paneer', ingredientId: 'paneer', displayName: 'Fresh Malai Paneer', brand: 'Demo Dairy', searchTerms: ['paneer', 'fresh paneer'], variants: [
    { spinId: 'spin_paneer_200', label: '200 g', packQuantity: 200, unit: 'g', pricePaise: 9500, inStock: true },
    { spinId: 'spin_paneer_500', label: '500 g', packQuantity: 500, unit: 'g', pricePaise: 21900, inStock: true },
  ] },
  { productId: 'product_tomato', ingredientId: 'tomato', displayName: 'Hybrid Tomatoes', brand: 'Fresh Picks', searchTerms: ['tomato', 'ripe tomatoes'], variants: [
    { spinId: 'spin_tomato_500', label: '500 g', packQuantity: 500, unit: 'g', pricePaise: 3400, inStock: true },
    { spinId: 'spin_tomato_1000', label: '1 kg', packQuantity: 1000, unit: 'g', pricePaise: 5900, inStock: true },
  ] },
  { productId: 'product_onion', ingredientId: 'onion', displayName: 'Fresh Onion', brand: 'Fresh Picks', searchTerms: ['onion'], variants: [
    { spinId: 'spin_onion_500', label: '500 g', packQuantity: 500, unit: 'g', pricePaise: 3600, inStock: true },
  ] },
  { productId: 'product_cashew', ingredientId: 'cashew', displayName: 'Whole Cashews', brand: 'Daily Pantry', searchTerms: ['cashews', 'cashew nuts'], variants: [
    { spinId: 'spin_cashew_100', label: '100 g', packQuantity: 100, unit: 'g', pricePaise: 9900, inStock: true },
    { spinId: 'spin_cashew_250', label: '250 g', packQuantity: 250, unit: 'g', pricePaise: 22900, inStock: true },
  ] },
  { productId: 'product_butter', ingredientId: 'butter', displayName: 'Pasteurised Butter', brand: 'Demo Dairy', searchTerms: ['butter', 'unsalted butter'], variants: [
    { spinId: 'spin_butter_100', label: '100 g', packQuantity: 100, unit: 'g', pricePaise: 6200, inStock: true },
    { spinId: 'spin_butter_500', label: '500 g', packQuantity: 500, unit: 'g', pricePaise: 28500, inStock: true },
  ] },
  { productId: 'product_cream', ingredientId: 'cream', displayName: 'Fresh Cream', brand: 'Demo Dairy', searchTerms: ['cream', 'fresh cream'], variants: [
    { spinId: 'spin_cream_200', label: '200 ml', packQuantity: 200, unit: 'ml', pricePaise: 7200, inStock: true },
  ] },
  { productId: 'product_gg', ingredientId: 'ginger-garlic', displayName: 'Ginger Garlic Paste', brand: 'Kitchen Basics', searchTerms: ['ginger garlic paste'], variants: [
    { spinId: 'spin_gg_100', label: '100 g', packQuantity: 100, unit: 'g', pricePaise: 4900, inStock: true },
  ] },
  { productId: 'product_chilli', ingredientId: 'chilli', displayName: 'Kashmiri Chilli Powder', brand: 'Spice Box', searchTerms: ['kashmiri chilli powder'], variants: [
    { spinId: 'spin_chilli_10tsp', label: '10 tsp jar', packQuantity: 10, unit: 'tsp', pricePaise: 6500, inStock: true },
  ] },
  { productId: 'product_garam', ingredientId: 'garam-masala', displayName: 'Garam Masala', brand: 'Spice Box', searchTerms: ['garam masala'], variants: [
    { spinId: 'spin_garam_10tsp', label: '10 tsp jar', packQuantity: 10, unit: 'tsp', pricePaise: 7200, inStock: true },
  ] },
  { productId: 'product_methi', ingredientId: 'kasuri-methi', displayName: 'Kasuri Methi', brand: 'Spice Box', searchTerms: ['kasuri methi'], variants: [
    { spinId: 'spin_methi_8tbsp', label: '8 tbsp pouch', packQuantity: 8, unit: 'tbsp', pricePaise: 3900, inStock: true },
  ] },
  { productId: 'product_salt', ingredientId: 'salt', displayName: 'Iodised Salt', brand: 'Daily Pantry', searchTerms: ['salt'], variants: [
    { spinId: 'spin_salt_100tsp', label: '1 kg', packQuantity: 100, unit: 'tsp', pricePaise: 2800, inStock: true },
  ] },
  { productId: 'product_oil', ingredientId: 'oil', displayName: 'Sunflower Oil', brand: 'Daily Pantry', searchTerms: ['oil', 'sunflower oil'], variants: [
    { spinId: 'spin_oil_67tbsp', label: '1 litre', packQuantity: 67, unit: 'tbsp', pricePaise: 14900, inStock: true },
  ] },
  { productId: 'product_coriander', ingredientId: 'coriander', displayName: 'Coriander Leaves', brand: 'Fresh Picks', searchTerms: ['coriander', 'coriander leaves'], variants: [
    { spinId: 'spin_coriander_50', label: '50 g', packQuantity: 50, unit: 'g', pricePaise: 1800, inStock: true },
  ] },
] as const satisfies readonly ProductCandidate[];
