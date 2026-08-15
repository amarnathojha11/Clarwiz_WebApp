import { useState, useMemo } from 'react';
import { INTEGRATIONS_LIST } from '../constants/integrations';
import type { IntegrationTool } from '../types/integration.types';

/**
 * Owns the Integrations page search + category filter state and derives the
 * matching integration list, so the page component stays presentational.
 */
export function useIntegrationFilter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredIntegrations = useMemo<IntegrationTool[]>(() => {
    const query = searchQuery.toLowerCase();
    return INTEGRATIONS_LIST.filter((item: IntegrationTool) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredIntegrations,
  };
}
