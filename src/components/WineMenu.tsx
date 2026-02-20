import { Wine } from '@/lib/supabase';
import { WineItem } from './WineItem';
import { useWineData } from '@/hooks/useWineData';
import { Skeleton } from '@/components/ui/skeleton';

type Lang = 'es' | 'en' | 'fr';

interface WineMenuProps {
  lang: Lang;
}

const wineTitles: Record<Lang, string> = {
  es: 'Vinos',
  en: 'Wines',
  fr: 'Vins',
};

export const WineMenu = ({ lang }: WineMenuProps) => {
  const { wines, loading, error } = useWineData(lang);

  if (error) {
    return (
      <div className="px-4 py-8 text-center text-menu-green">
        <p className="text-sm text-menu-green-muted">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="px-4 space-y-8">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <Skeleton className="h-6 w-32 mx-auto mb-4 bg-menu-green/10" />
            <Skeleton className="h-4 w-24 mx-auto mb-4 bg-menu-green/10" />
            <div className="space-y-3">
              {[1, 2, 3].map((j) => (
                <Skeleton key={j} className="h-8 w-full bg-menu-green/10" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Group wines by tipo, then by region (preserving id ASC order)
  const sections: { tipo: string; regions: { region: string; wines: Wine[] }[] }[] = [];

  wines.forEach((wine) => {
    let tipoSection = sections.find((s) => s.tipo === wine.tipo);
    if (!tipoSection) {
      tipoSection = { tipo: wine.tipo, regions: [] };
      sections.push(tipoSection);
    }
    let regionGroup = tipoSection.regions.find((r) => r.region === wine.region);
    if (!regionGroup) {
      regionGroup = { region: wine.region, wines: [] };
      tipoSection.regions.push(regionGroup);
    }
    regionGroup.wines.push(wine);
  });

  return (
    <div className="px-4">
      {sections.map((section) => (
        <div key={section.tipo} className="mb-8">
          {/* Tipo header */}
          <h3 className="text-menu-green text-lg font-semibold tracking-widest uppercase text-center border-b border-menu-green/30 pb-2 mb-4">
            {section.tipo}
          </h3>

          {section.regions.map((regionGroup) => (
            <div key={regionGroup.region} className="mb-6">
              {/* Region subheader */}
              <h4 className="text-menu-green-muted text-sm font-semibold tracking-widest uppercase text-center mb-3">
                {regionGroup.region}
              </h4>

              <div className="space-y-1">
                {regionGroup.wines.map((wine) => (
                  <WineItem key={wine.id} wine={wine} lang={lang} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
