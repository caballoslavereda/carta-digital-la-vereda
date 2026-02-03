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
      <div className="flex items-baseline gap-2">
        {/* Bullet point */}
        <span className="text-menu-bullet ml-1.5 flex-shrink-0">•</span>

        <div className="flex min-w-0 flex-1 items-baseline gap-1">
          {/* Dish name */}
          <span className="min-w-0 flex-[0_1_auto] text-menu-green font-medium">
            {plato}
          </span>

          {/* Dotted leader */}
          <div className="min-w-[1.5rem] flex-1 border-b border-dotted border-menu-green-muted" />
        </div>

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
        <div className="mt-2">
          <img
            src={image}
            alt={plato}
            className="w-full max-w-sm h-auto rounded-lg shadow-md"
          />
        </div>
      )}
    </div>
  );
};
