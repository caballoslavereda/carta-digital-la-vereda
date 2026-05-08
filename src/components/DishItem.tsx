import { AllergenIcon } from './AllergenIcon';
import { AllergenKey } from '@/lib/supabase';
import { TouchEvent, useRef } from 'react';

interface DishItemProps {
  id: number;
  plato: string;
  platoEs: string;
  descripcion: string | null;
  precio: string | null;
  allergens: AllergenKey[];
  lang: 'es' | 'en' | 'fr';
  showSpanishTouchLabel: boolean;
  isSpanishLabelVisible: boolean;
  onToggleSpanishLabel: (dishId: number) => void;
}

export const DishItem = ({
  id,
  plato,
  platoEs,
  descripcion,
  precio,
  allergens,
  lang,
  showSpanishTouchLabel,
  isSpanishLabelVisible,
  onToggleSpanishLabel,
}: DishItemProps) => {
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (!showSpanishTouchLabel) return;

    const touch = event.changedTouches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!showSpanishTouchLabel || !touchStartRef.current) return;

    const touch = event.changedTouches[0];
    const deltaX = Math.abs(touch.clientX - touchStartRef.current.x);
    const deltaY = Math.abs(touch.clientY - touchStartRef.current.y);
    const isTap = deltaX < 10 && deltaY < 10;

    touchStartRef.current = null;

    if (isTap) {
      onToggleSpanishLabel(id);
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
  };

  return (
    <div
      className="py-2 relative"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      {showSpanishTouchLabel && isSpanishLabelVisible && (
        <div className="absolute left-6 -top-2 z-10 rounded-md bg-menu-green px-2 py-1 text-xs font-medium text-menu-cream shadow-md">
          {platoEs}
        </div>
      )}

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
    </div>
  );
};
