import { AllergenIcon } from './AllergenIcon';
import { AllergenKey } from '@/lib/supabase';

interface DishItemProps {
  plato: string;
  descripcion: string | null;
  precio: string | null;
  allergens: AllergenKey[];
  lang: 'es' | 'en' | 'fr';
}

export const DishItem = ({ plato, descripcion, precio, allergens, lang }: DishItemProps) => {
  return (
    <div className="py-2">
      <div className="flex items-baseline gap-1">
        {/* Allergen icons */}
        {allergens.length > 0 && (
          <div className="flex items-center gap-0.5 flex-shrink-0">
            {allergens.map((allergen) => (
              <AllergenIcon key={allergen} allergen={allergen} lang={lang} />
            ))}
          </div>
        )}
        
        {/* Bullet point */}
        <span className="text-menu-bullet ml-1.5 flex-shrink-0">•</span>
        
        {/* Dish name */}
        <span className="text-menu-green font-medium ml-1 flex-shrink-0">
          {plato}
        </span>
        
        {/* Dotted leader */}
        <div className="flex-grow border-b border-dotted border-menu-green-muted mx-1 mb-1" />
        
        {/* Price */}
        {precio && (
          <span className="text-menu-green font-medium flex-shrink-0">
            {precio}
          </span>
        )}
      </div>
      
      {/* Description */}
      {descripcion && (
        <p className="text-menu-green-muted text-sm ml-6 mt-0.5 italic">
          {descripcion}
        </p>
      )}
    </div>
  );
};
