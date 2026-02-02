import { AllergenKey, allergenNames } from '@/lib/supabase';

// Import allergen images
import glIcon from '@/assets/allergens/gl.png';
import crIcon from '@/assets/allergens/cr.png';
import huIcon from '@/assets/allergens/hu.png';
import peIcon from '@/assets/allergens/pe.png';
import leIcon from '@/assets/allergens/le.png';
import fsIcon from '@/assets/allergens/fs.png';
import seIcon from '@/assets/allergens/se.png';
import suIcon from '@/assets/allergens/su.png';
import mlIcon from '@/assets/allergens/ml.png';

interface AllergenIconProps {
  allergen: AllergenKey;
  lang: 'es' | 'en' | 'fr';
}

// Map allergen keys to their image imports (only available ones)
const allergenImages: Partial<Record<AllergenKey, string>> = {
  gl: glIcon,
  cr: crIcon,
  hu: huIcon,
  pe: peIcon,
  le: leIcon,
  fs: fsIcon,
  se: seIcon,
  su: suIcon,
  ml: mlIcon,
};

export const AllergenIcon = ({ allergen, lang }: AllergenIconProps) => {
  const name = allergenNames[allergen][lang];
  const image = allergenImages[allergen];

  // If we have an image for this allergen, use it
  if (image) {
    return (
      <span title={name} className="inline-flex">
        <img 
          src={image} 
          alt={name} 
          className="w-6 h-6 rounded-full bg-menu-cream object-cover"
        />
      </span>
    );
  }

  // Fallback: show allergen code as text in a circle
  return (
    <span 
      title={name} 
      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-menu-cream border border-menu-green text-menu-green text-xs font-medium uppercase"
    >
      {allergen}
    </span>
  );
};
