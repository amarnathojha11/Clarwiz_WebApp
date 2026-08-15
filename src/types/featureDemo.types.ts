export type MemoryTabId = 'prices' | 'policy' | 'customer';

export interface MemoryTab {
  id: MemoryTabId;
  label: string;
}

export interface FeatureSearchResult {
  id: string;
  customer: string;
  delay: string;
  reason: string;
  src: string;
}

export interface FeatureSearchQuery {
  q: string;
  results: FeatureSearchResult[];
}

export type SignOffStatus = 'pending' | 'approved' | 'rejected';
