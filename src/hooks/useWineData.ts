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
        // Step 1: Get active IDs from vinos_es (source of truth for activo field)
        const { data: activeData, error: activeError } = await supabase
          .from('vinos_es')
          .select('id')
          .eq('activo', true)
          .order('id', { ascending: true });

        if (activeError) throw activeError;

        const activeIds = (activeData ?? []).map((row: { id: number }) => row.id);

        if (activeIds.length === 0) {
          cache[lang] = [];
          setWines([]);
          return;
        }

        // Step 2: Fetch wines in the requested language, filtered by active IDs
        const { data, error: fetchError } = await supabase
          .from(`vinos_${lang}`)
          .select('*')
          .in('id', activeIds)
          .order('id', { ascending: true });

        if (fetchError) throw fetchError;

        const result = (data ?? []) as Wine[];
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
