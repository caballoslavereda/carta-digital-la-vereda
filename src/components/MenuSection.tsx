import { DishItem } from './DishItem';
import { MergedDish, AllergenKey } from '@/lib/supabase';
import { getDishImage } from '@/lib/dishImages';

interface MenuSectionProps {
  title: string;
  dishes: MergedDish[];
  lang: 'es' | 'en' | 'fr';
}

export const MenuSection = ({ title, dishes, lang }: MenuSectionProps) => {
  return (
    <section className="mb-8">
      <h3 className="text-menu-green text-lg font-semibold tracking-widest uppercase text-center border-b border-menu-green/30 pb-2 mb-4">
        {title}
      </h3>
      <div className="space-y-1">
        {dishes.map((dish) => (
          <DishItem
            key={dish.id}
            plato={dish.plato}
            descripcion={dish.descripcion}
            precio={dish.precio}
            allergens={dish.allergens as AllergenKey[]}
            lang={lang}
            image={getDishImage(dish.platoEs)}
          />
        ))}
      </div>
    </section>
  );
};
