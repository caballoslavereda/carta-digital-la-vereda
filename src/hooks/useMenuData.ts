import { useState, useEffect } from 'react';
import { supabase, CartaEs, CartaLang, NuestraHistoria, MergedDish, allergenOrder } from '@/lib/supabase';

type Lang = 'es' | 'en' | 'fr';

interface MenuData {
  historia: string | null;
  sections: Map<string, MergedDish[]>;
  loading: boolean;
  error: string | null;
}

// Simple cache to avoid refetching
const cache: Record<Lang, { historia: string | null; sections: Map<string, MergedDish[]> } | null> = {
  es: null,
  en: null,
  fr: null,
};

export const useMenuData = (lang: Lang): MenuData => {
  const [historia, setHistoria] = useState<string | null>(null);
  const [sections, setSections] = useState<Map<string, MergedDish[]>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      // Check cache first
      if (cache[lang]) {
        setHistoria(cache[lang]!.historia);
        setSections(cache[lang]!.sections);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Fetch all data in parallel
        const [cartaEsRes, cartaLangRes, historiaRes] = await Promise.all([
          supabase
            .from('carta_es')
            .select('*')
            .eq('activo', true)
            .order('id', { ascending: true }),
          lang === 'es'
            ? Promise.resolve({ data: null, error: null })
            : supabase
                .from(`carta_${lang}`)
                .select('*')
                .order('id', { ascending: true }),
          supabase
            .from('nuestra_historia')
            .select('*')
            .single(),
        ]);

        if (cartaEsRes.error) throw cartaEsRes.error;
        if (cartaLangRes.error) throw cartaLangRes.error;

        const cartaEs = cartaEsRes.data as CartaEs[];
        const cartaLang = lang === 'es' ? null : (cartaLangRes.data as CartaLang[]);
        const historiaData = historiaRes.data as NuestraHistoria | null;

        // Create a map for language-specific data
        const langMap = new Map<number, CartaLang>();
        if (cartaLang) {
          cartaLang.forEach((item) => langMap.set(item.id, item));
        }

        // Merge data
        const mergedDishes: MergedDish[] = cartaEs.map((dish) => {
          const langData = langMap.get(dish.id);
          
          // Get active allergens in order
          const allergens = allergenOrder.filter((key) => dish[key] === true);

          return {
            id: dish.id,
            seccion: langData?.seccion ?? dish.seccion,
            plato: langData?.plato ?? dish.plato,
            platoEs: dish.plato, // Keep original Spanish name for image matching
            descripcion: langData?.descripcion ?? dish.descripcion,
            precio: dish.precio,
            allergens,
          };
        });

        // Group by section
        const sectionsMap = new Map<string, MergedDish[]>();
        mergedDishes.forEach((dish) => {
          const existing = sectionsMap.get(dish.seccion) || [];
          existing.push(dish);
          sectionsMap.set(dish.seccion, existing);
        });

        // Cache the result
        cache[lang] = {
          historia: historiaData?.[lang] ?? null,
          sections: sectionsMap,
        };

        setHistoria(historiaData?.[lang] ?? null);
        setSections(sectionsMap);
      } catch (err) {
        console.error('Error fetching menu data:', err);
        setError(err instanceof Error ? err.message : 'Error al cargar los datos');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [lang]);

  return { historia, sections, loading, error };
};
