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
  // Split allergens into rows of 5, 5, and 4
  const firstRow = allergenOrder.slice(0, 5);
  const secondRow = allergenOrder.slice(5, 10);
  const thirdRow = allergenOrder.slice(10, 14);

  const renderAllergenItem = (allergen: AllergenKey) => (
    <div key={allergen} className="flex flex-col items-center gap-1">
      <img
        src={allergenImages[allergen]}
        alt={allergenNames[allergen][lang]}
        className="w-12 h-12 rounded-full bg-menu-cream object-contain"
      />
      <span className="text-[10px] text-menu-green-muted text-center leading-tight max-w-[48px]">
        {allergenNames[allergen][lang]}
      </span>
    </div>
  );

  return (
    <div className="px-4 py-6">
      <h2 className="text-lg font-semibold text-menu-green text-center uppercase tracking-wider mb-6">
        {sectionTitles[lang]}
      </h2>
      
      <div className="space-y-4">
        {/* First row - 5 items */}
        <div className="flex justify-between px-2">
          {firstRow.map(renderAllergenItem)}
        </div>
        
        {/* Second row - 5 items */}
        <div className="flex justify-between px-2">
          {secondRow.map(renderAllergenItem)}
        </div>
        
        {/* Third row - 4 items centered */}
        <div className="flex justify-center gap-8 px-2">
          {thirdRow.map(renderAllergenItem)}
        </div>
      </div>
    </div>
  );
};
