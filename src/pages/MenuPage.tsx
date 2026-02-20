import { useRef, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { LanguageSelector } from '@/components/LanguageSelector';
import { OurStory } from '@/components/OurStory';
import { MenuSection } from '@/components/MenuSection';
import { WineMenu } from '@/components/WineMenu';
import { AllergensLegend } from '@/components/AllergensLegend';
import { useMenuData } from '@/hooks/useMenuData';
import { Skeleton } from '@/components/ui/skeleton';

const storyTitles = {
  es: 'Nuestra Historia',
  en: 'Our Story',
  fr: 'Notre Histoire',
};

const tabLabels = {
  es: { carta: 'Carta', vinos: 'Vinos' },
  en: { carta: 'Menu', vinos: 'Wines' },
  fr: { carta: 'Carte', vinos: 'Vins' },
};

type Lang = 'es' | 'en' | 'fr';
type Tab = 'carta' | 'vinos';

const MenuPage = () => {
  const { lang } = useParams<{ lang: string }>();
  const [activeTab, setActiveTab] = useState<Tab>('carta');
  const contentRef = useRef<HTMLDivElement>(null);

  // Validate language
  if (!lang || !['es', 'en', 'fr'].includes(lang)) {
    return <Navigate to="/es" replace />;
  }

  const validLang = lang as Lang;
  const { historia, sections, loading, error } = useMenuData(validLang);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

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

        {/* Tabs: CARTA / VINOS — folder/Excel style */}
        <div className="px-4 mb-0">
          <div className="flex items-end border-b border-menu-green/30">
            <button
              onClick={() => handleTabChange('carta')}
              className={`relative flex-1 py-2.5 text-sm font-semibold tracking-widest uppercase transition-colors rounded-t-md border border-b-0 -mb-px ${
                activeTab === 'carta'
                  ? 'bg-menu-cream text-menu-green border-menu-green/30 z-10'
                  : 'bg-menu-cream-dark text-menu-green-muted border-menu-green/20 hover:bg-menu-cream hover:text-menu-green'
              }`}
            >
              {tabLabels[validLang].carta}
            </button>
            <button
              onClick={() => handleTabChange('vinos')}
              className={`relative flex-1 py-2.5 text-sm font-semibold tracking-widest uppercase transition-colors rounded-t-md border border-b-0 -mb-px ml-1 ${
                activeTab === 'vinos'
                  ? 'bg-menu-cream text-menu-green border-menu-green/30 z-10'
                  : 'bg-menu-cream-dark text-menu-green-muted border-menu-green/20 hover:bg-menu-cream hover:text-menu-green'
              }`}
            >
              {tabLabels[validLang].vinos}
            </button>
          </div>
        </div>
        <div className="mb-6" />

        {/* Content anchor */}
        <div ref={contentRef} />

        {/* Menu sections */}
        {activeTab === 'carta' && (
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
        )}

        {/* Wine menu */}
        {activeTab === 'vinos' && <WineMenu lang={validLang} />}

        {/* Divider */}
        <div className="border-t border-menu-green/20 mx-8 my-4" />

        {/* Allergens Legend — only on carta tab */}
        {activeTab === 'carta' && <AllergensLegend lang={validLang} />}
      </div>
    </div>
  );
};

export default MenuPage;
