import { useState } from 'react';
import { TopicContext } from '../hooks/useTopic';

export const TopicProvider = ({ children }) => {
  const [topic, setTopic] = useState(null);

  const contextValue = {
    topic,
    setTopic,
  };

  return <TopicContext.Provider value={contextValue}>{children}</TopicContext.Provider>;
};
