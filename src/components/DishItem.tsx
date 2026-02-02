import { AllergenIcon } from './AllergenIcon';
import { AllergenKey } from '@/lib/supabase';

interface DishItemProps {
  plato: string;
  descripcion: string | null;
  precio: string | null;
  allergens: AllergenKey[];
  lang: 'es' | 'en' | 'fr';
  image?: string | null;
}

export const DishItem = ({ plato, descripcion, precio, allergens, lang, image }: DishItemProps) => {
  return (
    <div className="py-2">
      <div className="flex flex-wrap items-baseline gap-x-1 gap-y-0.5">
        {/* Bullet point */}
        <span className="text-menu-bullet ml-1.5 flex-shrink-0">•</span>
        
        {/* Dish name */}
        <span className="text-menu-green font-medium ml-1">
          {plato}
        </span>
        
        <div className="flex w-full items-baseline gap-1 sm:w-auto sm:flex-grow">
          {/* Dotted leader */}
          <div className="flex-grow border-b border-dotted border-menu-green-muted mx-1 mb-1" />
          
          {/* Price */}
          {precio && (
            <span className="text-menu-green font-medium flex-shrink-0">
              {precio}
            </span>
          )}
        </div>
      </div>
      
      {/* Description */}
      {descripcion && (
        <p className="text-menu-green-muted text-sm ml-6 mt-0.5 italic">
          {descripcion}
        </p>
      )}

      {/* Allergen icons */}
      {allergens.length > 0 && (
        <div className="flex items-center gap-0.5 ml-6 mt-1">
          {allergens.map((allergen) => (
            <AllergenIcon key={allergen} allergen={allergen} lang={lang} />
          ))}
        </div>
      )}

      {/* Dish image */}
      {image && (
        <div className="ml-6 mt-2">
          <img
            src={image}
            alt={plato}
            className="w-48 h-auto rounded-lg shadow-md"
          />
        </div>
      )}
    </div>
  );
};
