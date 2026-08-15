import { useState, useCallback } from 'react';

export function useTabs<T extends string>(initialTab: T) {
  const [activeTab, setActiveTab] = useState<T>(initialTab);

  const changeTab = useCallback((tab: T) => {
    setActiveTab(tab);
  }, []);

  return {
    activeTab,
    changeTab,
    isTabActive: (tab: T) => activeTab === tab,
  };
}
