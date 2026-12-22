import { en } from './en';
import { id } from './id';
import type { Language, TranslationDictionary } from './types';

export const translations: Record<Language, TranslationDictionary> = {
  en,
  id,
};

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    return vars[key] !== undefined ? String(vars[key]) : match;
  });
}

export type { Language, TranslationDictionary };
