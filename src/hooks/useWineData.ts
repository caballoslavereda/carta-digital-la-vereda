import { useState, useEffect } from 'react';
import { supabase, Wine } from '@/lib/supabase';

type Lang = 'es' | 'en' | 'fr';

interface WineData {
  wines: Wine[];
  loading: boolean;
  error: string | null;
}

const cache: Record<Lang, Wine[] | null> = {
  es: null,
  en: null,
  fr: null,
};

export const useWineData = (lang: Lang): WineData => {
  const [wines, setWines] = useState<Wine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWines = async () => {
      if (cache[lang]) {
        setWines(cache[lang]!);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Step 1: Get active wines and shared fields from vinos_es (source of truth)
        const { data: esData, error: esError } = await supabase
          .from('vinos_es')
          .select('id, recomendacion_enologo, precio')
          .eq('activo', true)
          .order('id', { ascending: true });

        if (esError) throw esError;

        const activeRows = (esData ?? []) as Pick<Wine, 'id' | 'recomendacion_enologo' | 'precio'>[];
        const activeIds = activeRows.map((row) => row.id);
        const sharedById = new Map(activeRows.map((row) => [row.id, row]));

        if (activeIds.length === 0) {
          cache[lang] = [];
          setWines([]);
          return;
        }

        // Step 2: Fetch localized wine content, filtered by active IDs
        const { data, error: fetchError } = await supabase
          .from(`vinos_${lang}`)
          .select('id, tipo, region, nombre, descripcion, nota_de_cata')
          .in('id', activeIds)
          .order('id', { ascending: true });

        if (fetchError) throw fetchError;

        const result = ((data ?? []) as Omit<Wine, 'recomendacion_enologo' | 'precio'>[])
          .map((wine) => {
            const shared = sharedById.get(wine.id);

            if (!shared) return null;

            return {
              ...wine,
              recomendacion_enologo: shared.recomendacion_enologo,
              precio: shared.precio,
            };
          })
          .filter((wine): wine is Wine => wine !== null);

        cache[lang] = result;
        setWines(result);
      } catch (err) {
        console.error('Error fetching wine data:', err);
        setError(err instanceof Error ? err.message : 'Error al cargar los vinos');
      } finally {
        setLoading(false);
      }
    };

    fetchWines();
  }, [lang]);

  return { wines, loading, error };
};
