import { AllergenKey, allergenNames } from '@/lib/supabase';

// Import all allergen images
import glIcon from '@/assets/allergens/gl.png';
import crIcon from '@/assets/allergens/cr.png';
import huIcon from '@/assets/allergens/hu.png';
import peIcon from '@/assets/allergens/pe.png';
import caIcon from '@/assets/allergens/ca.png';
import soIcon from '@/assets/allergens/so.png';
import leIcon from '@/assets/allergens/le.png';
import fsIcon from '@/assets/allergens/fs.png';
import apIcon from '@/assets/allergens/ap.png';
import moIcon from '@/assets/allergens/mo.png';
import seIcon from '@/assets/allergens/se.png';
import suIcon from '@/assets/allergens/su.png';
import alIcon from '@/assets/allergens/al.png';
import mlIcon from '@/assets/allergens/ml.png';

interface AllergenIconProps {
  allergen: AllergenKey;
  lang: 'es' | 'en' | 'fr';
}

// Map allergen keys to their image imports
const allergenImages: Record<AllergenKey, string> = {
  gl: glIcon,
  cr: crIcon,
  hu: huIcon,
  pe: peIcon,
  ca: caIcon,
  so: soIcon,
  le: leIcon,
  fs: fsIcon,
  ap: apIcon,
  mo: moIcon,
  se: seIcon,
  su: suIcon,
  al: alIcon,
  ml: mlIcon,
};

export const AllergenIcon = ({ allergen, lang }: AllergenIconProps) => {
  const name = allergenNames[allergen][lang];
  const image = allergenImages[allergen];

  return (
    <span title={name} className="inline-flex">
      <img 
        src={image} 
        alt={name} 
        className="w-6 h-6 rounded-full bg-menu-cream object-cover"
      />
    </span>
  );
};
