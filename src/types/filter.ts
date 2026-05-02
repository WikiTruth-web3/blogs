import { Language } from "@/contexts/LanguageContext";

export type CategoryKey = 'ALL_ENTRIES' | 'NEWS' | 'RESEARCH' | 'SUCCESS_STORIES';
export type SortKey = 'RECENTLY_ADDED' | 'OLDEST_FIRST' | 'DEFAULT';
export type FilterKey = 'ALL' | 'INTERNAL' | 'EXTERNAL';

export interface MetaDataLabel {
  en: string;
  zh: string;
}

export const CATEGORY_META: Record<CategoryKey, MetaDataLabel> = {
  ALL_ENTRIES: { en: 'All Entries', zh: '全部' },
  NEWS: { en: 'News', zh: '新闻' },
  RESEARCH: { en: 'Research', zh: '研究' },
  SUCCESS_STORIES: { en: 'Success Stories', zh: '成功案例' },
};

export const SORT_META: Record<SortKey, MetaDataLabel> = {
  RECENTLY_ADDED: { en: 'Recently Added', zh: '最近添加' },
  OLDEST_FIRST: { en: 'Oldest First', zh: '从旧到新' },
  DEFAULT: { en: 'Default', zh: '默认' },
};

export const FILTER_META: Record<FilterKey, MetaDataLabel> = {
  ALL: { en: 'All', zh: '全部' },
  INTERNAL: { en: 'Internal Blog', zh: '内部博客' },
  EXTERNAL: { en: 'External Blog', zh: '外部博客' },
};

export const CATEGORY_OPTIONS = Object.keys(CATEGORY_META) as CategoryKey[];
export const SORT_OPTIONS = Object.keys(SORT_META) as SortKey[];
export const FILTER_OPTIONS = Object.keys(FILTER_META) as FilterKey[];


export const getMetaLabel = (
  meta: Record<string, MetaDataLabel>, 
  key: string, 
  language: Language
): string => {
  return meta[key]?.[language] || key;
};
