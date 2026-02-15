import { TabContext } from '@/hooks/useTab';
import { useState } from 'react';

export const TabProvider = ({ children }) => {
  const [tabs, setTabs] = useState([]);

  const contextValues = {
    tabs,
    setTabs,
  };

  return <TabContext.Provider value={contextValues}>{children}</TabContext.Provider>;
};
