import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables: VITE_SUPABASE_URL and/or VITE_SUPABASE_ANON_KEY');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for our data
export interface CartaEs {
  id: number;
  seccion: string;
  plato: string;
  descripcion: string | null;
  precio: string | null;
  activo: boolean;
  gl: boolean;
  cr: boolean;
  hu: boolean;
  pe: boolean;
  ca: boolean;
  so: boolean;
  le: boolean;
  fs: boolean;
  ap: boolean;
  mo: boolean;
  se: boolean;
  su: boolean;
  al: boolean;
  ml: boolean;
}

export interface CartaLang {
  id: number;
  seccion: string;
  plato: string;
  descripcion: string | null;
}

export interface NuestraHistoria {
  es: string;
  en: string;
  fr: string;
}

export interface MergedDish {
  id: number;
  seccion: string;
  plato: string;
  platoEs: string; // Original Spanish name for image matching
  descripcion: string | null;
  precio: string | null;
  allergens: string[];
}

export interface Wine {
  id: number;
  tipo: string;
  region: string;
  nombre: string;
  descripcion: string | null;
  nota_de_cata: string;
  recomendacion_enologo: boolean;
  precio: string;
}

export const sommerlierRecommendation: Record<string, string> = {
  es: 'Recomendación de nuestro enólogo',
  en: 'Recommendation from our oenologist',
  fr: 'Recommandation de notre œnologue',
};

// Allergen order (fixed)
export const allergenOrder = ['gl', 'cr', 'hu', 'pe', 'ca', 'so', 'le', 'fs', 'ap', 'mo', 'se', 'su', 'al', 'ml'] as const;

export type AllergenKey = typeof allergenOrder[number];

export const allergenNames: Record<AllergenKey, { es: string; en: string; fr: string }> = {
  gl: { es: 'Gluten', en: 'Gluten', fr: 'Gluten' },
  cr: { es: 'Crustáceos', en: 'Crustaceans', fr: 'Crustacés' },
  hu: { es: 'Huevos', en: 'Eggs', fr: 'Œufs' },
  pe: { es: 'Pescado', en: 'Fish', fr: 'Poisson' },
  ca: { es: 'Cacahuetes', en: 'Peanuts', fr: 'Arachides' },
  so: { es: 'Soja', en: 'Soy', fr: 'Soja' },
  le: { es: 'Leche', en: 'Milk', fr: 'Lait' },
  fs: { es: 'Frutos secos', en: 'Tree nuts', fr: 'Fruits à coque' },
  ap: { es: 'Apio', en: 'Celery', fr: 'Céleri' },
  mo: { es: 'Mostaza', en: 'Mustard', fr: 'Moutarde' },
  se: { es: 'Sésamo', en: 'Sesame', fr: 'Sésame' },
  su: { es: 'Sulfitos', en: 'Sulphites', fr: 'Sulfites' },
  al: { es: 'Altramuces', en: 'Lupin', fr: 'Lupin' },
  ml: { es: 'Moluscos', en: 'Molluscs', fr: 'Mollusques' },
};
