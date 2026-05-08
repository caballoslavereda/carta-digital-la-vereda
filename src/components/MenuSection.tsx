import { DishItem } from './DishItem';
import { MergedDish, AllergenKey } from '@/lib/supabase';
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

interface MenuSectionProps {
  title: string;
  dishes: MergedDish[];
  lang: 'es' | 'en' | 'fr';
}

export const MenuSection = ({ title, dishes, lang }: MenuSectionProps) => {
  const isMobile = useIsMobile();
  const shouldShowTouchTranslation = isMobile && (lang === 'en' || lang === 'fr');
  const [activeDishId, setActiveDishId] = useState<number | null>(null);

  useEffect(() => {
    if (!shouldShowTouchTranslation || activeDishId === null) return;

    const handleScroll = () => setActiveDishId(null);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeDishId, shouldShowTouchTranslation]);

  useEffect(() => {
    if (!shouldShowTouchTranslation) {
      setActiveDishId(null);
    }
  }, [shouldShowTouchTranslation]);

  const handleToggleSpanishLabel = (dishId: number) => {
    if (!shouldShowTouchTranslation) return;
    setActiveDishId((prevId) => (prevId === dishId ? null : dishId));
  };

  return (
    <section className="mb-8">
      <h3 className="text-menu-green text-lg font-semibold tracking-widest uppercase text-center border-b border-menu-green/30 pb-2 mb-4">
        {title}
      </h3>
      <div className="space-y-1">
        {dishes.map((dish) => (
          <DishItem
            key={dish.id}
            id={dish.id}
            plato={dish.plato}
            platoEs={dish.platoEs}
            descripcion={dish.descripcion}
            precio={dish.precio}
            allergens={dish.allergens as AllergenKey[]}
            lang={lang}
            showSpanishTouchLabel={shouldShowTouchTranslation}
            isSpanishLabelVisible={activeDishId === dish.id}
            onToggleSpanishLabel={handleToggleSpanishLabel}
          />
        ))}
      </div>
    </section>
  );
};
