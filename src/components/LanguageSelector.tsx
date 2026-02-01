import { useNavigate, useLocation } from 'react-router-dom';

const languages = [
  { code: 'es', flag: '🇪🇸', label: 'Español' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
];

export const LanguageSelector = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentLang = location.pathname.slice(1) || 'es';

  return (
    <div className="flex justify-center gap-4 py-4">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => navigate(`/${lang.code}`)}
          className={`text-2xl px-3 py-2 rounded-lg transition-all ${
            currentLang === lang.code
              ? 'bg-menu-green/10 ring-2 ring-menu-green'
              : 'hover:bg-menu-cream-dark'
          }`}
          aria-label={lang.label}
        >
          {lang.flag}
        </button>
      ))}
    </div>
  );
};
