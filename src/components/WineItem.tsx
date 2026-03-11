import { Wine, sommerlierRecommendation } from '@/lib/supabase';
import wineGlassIcon from '@/assets/wine-glass-icon.png';

interface WineItemProps {
  wine: Wine;
  lang: 'es' | 'en' | 'fr';
}

export const WineItem = ({ wine, lang }: WineItemProps) => {
  const tastingNote = wine.nota_de_cata?.trim();

  return (
    <div className="py-2">
      <div className="flex items-baseline gap-2">
        {/* Bullet */}
        <span className="text-menu-bullet ml-1.5 flex-shrink-0">•</span>

        <div className="flex min-w-0 flex-1 items-baseline gap-1">
          {/* Wine name */}
          <span className="min-w-0 flex-[0_1_auto] text-menu-green font-medium">
            {wine.nombre}
          </span>
          {/* Dotted leader */}
          <div className="min-w-[1.5rem] flex-1 border-b border-dotted border-menu-green-muted" />
        </div>

        {/* Price */}
        <span className="text-menu-green font-medium flex-shrink-0">
          {wine.precio}
        </span>
      </div>

      {/* Description */}
      {wine.descripcion && (
        <p className="text-menu-green-muted text-sm ml-6 mt-0.5 italic">
          {wine.descripcion}
        </p>
      )}

      {/* Tasting note */}
      {tastingNote && (
        <p className="text-menu-green-muted text-sm ml-6 mt-0.5 italic">
          ({tastingNote})
        </p>
      )}

      {/* Sommelier recommendation */}
      {wine.recomendacion_enologo && (
        <p className="text-menu-green text-sm ml-6 mt-0.5">
          <span className="inline-flex items-center gap-1">
            <strong>{sommerlierRecommendation[lang]}</strong>
            <img src={wineGlassIcon} alt="" className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          </span>
        </p>
      )}
    </div>
  );
};
