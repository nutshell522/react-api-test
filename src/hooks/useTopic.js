import { createContext } from 'react';
import { useCustomContext } from './useCustomContext';

export const TopicContext = createContext(null);

export const useTopic = () => useCustomContext({ context: TopicContext, hooksName: 'useTopic' });
