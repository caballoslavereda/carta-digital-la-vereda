import { allergenOrder, allergenNames, AllergenKey } from '@/lib/supabase';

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

interface AllergensLegendProps {
  lang: 'es' | 'en' | 'fr';
}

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

const sectionTitles = {
  es: 'Alérgenos',
  en: 'Allergens',
  fr: 'Allergènes',
};

export const AllergensLegend = ({ lang }: AllergensLegendProps) => {
  // Split allergens into two rows of 7
  const firstRow = allergenOrder.slice(0, 7);
  const secondRow = allergenOrder.slice(7, 14);

  return (
    <div className="px-4 py-6">
      <h2 className="text-lg font-semibold text-menu-green text-center uppercase tracking-wider mb-6">
        {sectionTitles[lang]}
      </h2>
      
      <div className="space-y-4">
        {/* First row */}
        <div className="flex justify-between px-2">
          {firstRow.map((allergen) => (
            <div key={allergen} className="flex flex-col items-center gap-1">
              <img
                src={allergenImages[allergen]}
                alt={allergenNames[allergen][lang]}
                className="w-10 h-10 rounded-full bg-menu-cream object-cover"
              />
              <span className="text-[10px] text-menu-green-muted text-center leading-tight max-w-[40px]">
                {allergenNames[allergen][lang]}
              </span>
            </div>
          ))}
        </div>
        
        {/* Second row */}
        <div className="flex justify-between px-2">
          {secondRow.map((allergen) => (
            <div key={allergen} className="flex flex-col items-center gap-1">
              <img
                src={allergenImages[allergen]}
                alt={allergenNames[allergen][lang]}
                className="w-10 h-10 rounded-full bg-menu-cream object-cover"
              />
              <span className="text-[10px] text-menu-green-muted text-center leading-tight max-w-[40px]">
                {allergenNames[allergen][lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
