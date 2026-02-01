import { AllergenKey, allergenNames } from '@/lib/supabase';

interface AllergenIconProps {
  allergen: AllergenKey;
  lang: 'es' | 'en' | 'fr';
}

const allergenIcons: Record<AllergenKey, React.FC<{ className?: string }>> = {
  gl: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3C8 3 5 6 5 10c0 3 2 5 4 6v2h6v-2c2-1 4-3 4-6 0-4-3-7-7-7z" />
      <path d="M9 21h6M12 18v3" />
    </svg>
  ),
  cr: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="14" rx="6" ry="4" />
      <path d="M6 14c-2-1-3-3-2-5M18 14c2-1 3-3 2-5M8 10V6M16 10V6M10 10V7M14 10V7" />
    </svg>
  ),
  hu: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="13" rx="7" ry="8" />
      <ellipse cx="12" cy="13" rx="3" ry="3.5" />
    </svg>
  ),
  pe: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 12c0 0 3-6 9-6s9 6 9 6-3 6-9 6-9-6-9-6z" />
      <circle cx="12" cy="12" r="2" />
      <path d="M20 8l2-2M20 16l2 2" />
    </svg>
  ),
  ca: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="9" cy="14" rx="4" ry="6" />
      <ellipse cx="15" cy="14" rx="4" ry="6" />
      <path d="M12 8V4" />
    </svg>
  ),
  so: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="8" cy="10" rx="3" ry="4" />
      <ellipse cx="16" cy="10" rx="3" ry="4" />
      <ellipse cx="12" cy="16" rx="3" ry="4" />
    </svg>
  ),
  le: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 4h8l1 8c0 4-2 8-5 8s-5-4-5-8l1-8z" />
      <path d="M6 8h12" />
    </svg>
  ),
  fs: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4c-3 0-6 3-6 7 0 3 2 6 4 8h4c2-2 4-5 4-8 0-4-3-7-6-7z" />
      <path d="M12 4V2M9 19v2M15 19v2" />
    </svg>
  ),
  ap: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20c-3 0-5-2-5-5V8c0-2 2-4 5-4s5 2 5 4v7c0 3-2 5-5 5z" />
      <path d="M9 8h6M9 12h6M9 16h6" />
    </svg>
  ),
  mo: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
    </svg>
  ),
  se: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="8" cy="8" rx="2" ry="3" />
      <ellipse cx="16" cy="8" rx="2" ry="3" />
      <ellipse cx="12" cy="14" rx="2" ry="3" />
      <ellipse cx="6" cy="16" rx="2" ry="3" />
      <ellipse cx="18" cy="16" rx="2" ry="3" />
    </svg>
  ),
  su: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 4l4 8 4-8" />
      <path d="M6 20h12" />
      <path d="M12 12v8" />
    </svg>
  ),
  al: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="12" rx="5" ry="8" />
      <path d="M12 4c2 2 2 4 0 6s-2 4 0 6" />
    </svg>
  ),
  ml: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 14c0 4 4 6 8 6s8-2 8-6c0-3-3-5-8-8-5 3-8 5-8 8z" />
      <path d="M8 14c0-2 2-3 4-4M16 14c0-2-2-3-4-4" />
    </svg>
  ),
};

export const AllergenIcon = ({ allergen, lang }: AllergenIconProps) => {
  const Icon = allergenIcons[allergen];
  const name = allergenNames[allergen][lang];

  return (
    <span title={name} className="inline-flex">
      <Icon className="w-4 h-4 text-menu-green" />
    </span>
  );
};
