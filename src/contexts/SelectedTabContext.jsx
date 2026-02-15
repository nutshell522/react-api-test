import { SelectedTabContext } from '@/hooks/useSelectedTab';
import { useState } from 'react';

export const SelectedTabProvider = ({ children }) => {
  const [selectedTab, setSelectedTab] = useState('');

  const contextValues = {
    selectedTab,
    setSelectedTab,
  };

  return <SelectedTabContext.Provider value={contextValues}>{children}</SelectedTabContext.Provider>;
};
