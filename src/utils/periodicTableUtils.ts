import {
  ALL_118_ELEMENTS,
  FullChemicalElement,
  FullElementCategory,
} from '../data/periodicTableFullData';
import { normalizeVietnamese } from './webPortalUtils';

export interface PeriodicFilterOptions {
  category: 'all' | FullElementCategory;
  query: string;
  onlyFirst20?: boolean;
}

export function matchesElementFilter(
  element: FullChemicalElement,
  options: PeriodicFilterOptions
): boolean {
  if (options.onlyFirst20 && element.z > 20) {
    return false;
  }

  if (options.category !== 'all' && element.category !== options.category) {
    return false;
  }

  const trimmed = options.query.trim();
  if (!trimmed) {
    return true;
  }

  const q = normalizeVietnamese(trimmed);
  if (String(element.z) === q) {
    return true;
  }

  const haystack = normalizeVietnamese(
    `${element.symbol} ${element.name} ${element.vietnameseNote ?? ''} ${element.z} ${element.groupLabel}`
  );
  return haystack.includes(q);
}

export function filterPeriodicElements(
  options: PeriodicFilterOptions,
  elements: FullChemicalElement[] = ALL_118_ELEMENTS
): FullChemicalElement[] {
  return elements.filter((el) => matchesElementFilter(el, options));
}

export function getCategoryCounts(
  elements: FullChemicalElement[] = ALL_118_ELEMENTS
): Record<'all' | FullElementCategory, number> {
  const counts: Record<'all' | FullElementCategory, number> = {
    all: elements.length,
    'kim-loai': 0,
    'a-kim': 0,
    'phi-kim': 0,
    'khi-hiem': 0,
  };

  for (const el of elements) {
    counts[el.category] += 1;
  }

  return counts;
}
