import { createContext } from 'react';
import { useCustomContext } from './useCustomContext';

export const SelectedTabContext = createContext(null);

export const useSelectedTab = () => useCustomContext({ context: SelectedTabContext, hooksName: 'useSelectedTab' });
