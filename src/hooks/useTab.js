import { createContext } from 'react';
import { useCustomContext } from './useCustomContext';

export const TabContext = createContext(null);

export const useTab = () => useCustomContext({ context: TabContext, hooksName: 'useTab' });
