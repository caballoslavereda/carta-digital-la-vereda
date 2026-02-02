import { useParams, Navigate } from 'react-router-dom';
import { LanguageSelector } from '@/components/LanguageSelector';
import { OurStory } from '@/components/OurStory';
import { MenuSection } from '@/components/MenuSection';
import { AllergensLegend } from '@/components/AllergensLegend';
import { useMenuData } from '@/hooks/useMenuData';
import { Skeleton } from '@/components/ui/skeleton';

const storyTitles = {
  es: 'Nuestra Historia',
  en: 'Our Story',
  fr: 'Notre Histoire',
};

type Lang = 'es' | 'en' | 'fr';

const MenuPage = () => {
  const { lang } = useParams<{ lang: string }>();
  
  // Validate language
  if (!lang || !['es', 'en', 'fr'].includes(lang)) {
    return <Navigate to="/es" replace />;
  }

  const validLang = lang as Lang;
  const { historia, sections, loading, error } = useMenuData(validLang);

  if (error) {
    return (
      <div className="min-h-screen bg-menu-cream flex items-center justify-center p-4">
        <div className="text-center text-menu-green">
          <p className="text-lg font-medium">Error al cargar la carta</p>
          <p className="text-sm text-menu-green-muted mt-2">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-menu-cream">
      <div className="max-w-lg mx-auto pb-8">
        {/* Language selector */}
        <LanguageSelector />

        {/* Our Story section */}
        {loading ? (
          <div className="px-4 py-8">
            <Skeleton className="h-6 w-48 mx-auto mb-6 bg-menu-green/10" />
            <Skeleton className="h-48 w-48 mx-auto mb-6 rounded-lg bg-menu-green/10" />
            <Skeleton className="h-20 w-full bg-menu-green/10" />
          </div>
        ) : historia ? (
          <OurStory title={storyTitles[validLang]} content={historia} />
        ) : null}

        {/* Divider */}
        <div className="border-t border-menu-green/20 mx-8 my-4" />

        {/* Menu sections */}
        <div className="px-4">
          {loading ? (
            <div className="space-y-8">
              {[1, 2, 3].map((i) => (
                <div key={i}>
                  <Skeleton className="h-6 w-32 mx-auto mb-4 bg-menu-green/10" />
                  <div className="space-y-3">
                    {[1, 2, 3].map((j) => (
                      <Skeleton key={j} className="h-8 w-full bg-menu-green/10" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            Array.from(sections.entries()).map(([sectionName, dishes]) => (
              <MenuSection
                key={sectionName}
                title={sectionName}
                dishes={dishes}
                lang={validLang}
              />
            ))
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-menu-green/20 mx-8 my-4" />

        {/* Allergens Legend */}
        <AllergensLegend lang={validLang} />
      </div>
    </div>
  );
};

export default MenuPage;
