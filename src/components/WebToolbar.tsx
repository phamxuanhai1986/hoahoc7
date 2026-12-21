import { useState } from 'react';
import { FlaskConical, Moon, Search, Sun, X } from 'lucide-react';
import {
  SearchResultItem,
  WebThemeId,
  searchCurriculum,
} from '../utils/webPortalUtils';
import { PWAInstallButton } from './PWAInstallButton';

interface WebToolbarProps {
  theme: WebThemeId;
  onChangeTheme: (theme: WebThemeId) => void;
  onSelectSearchResult: (item: SearchResultItem) => void;
}

const THEME_OPTIONS: Array<{
  id: WebThemeId;
  label: string;
  icon: typeof Sun;
}> = [
  { id: 'light', label: 'Sáng', icon: Sun },
  { id: 'lab', label: 'Xanh Lab', icon: FlaskConical },
  { id: 'dark', label: 'Tối', icon: Moon },
];

export function WebToolbar({
  theme,
  onChangeTheme,
  onSelectSearchResult,
}: WebToolbarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const results = searchCurriculum(query);

  return (
    <div className="bg-white/80 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Quick Search Input */}
        <div className="relative flex-1 max-w-md">
          <label htmlFor="global-chem-search" className="sr-only">
            Tìm nhanh nguyên tố, lý thuyết hoặc bài tập Hóa 7
          </label>
          <Search
            className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="global-chem-search"
            type="text"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Tìm nhanh: Nguyên tử, Natri, Hóa trị, CaCO3..."
            className="w-full pl-9 pr-8 py-1.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-900"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}

          {isOpen && query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Kết quả tìm kiếm nhanh"
              className="absolute left-0 right-0 top-full mt-1.5 z-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg overflow-hidden"
            >
              {results.length === 0 ? (
                <div className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                  Không tìm thấy kết quả phù hợp với “{query}”.
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                  {results.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectSearchResult(item);
                        setQuery('');
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.subtitle}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3-Mode Web Theme Switcher + Web App Install Button */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Giao diện web:
            </span>
            <div
              role="group"
              aria-label="Chọn giao diện màu cho trang web"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg"
            >
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onChangeTheme(opt.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
          <PWAInstallButton />
        </div>
      </div>
    </div>
  );
}
