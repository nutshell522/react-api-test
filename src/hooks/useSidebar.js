import { useTopic } from './useTopic';
import { TOPIC_KEYS } from '../constants/topicKeys';

export const useSidebar = () => {
  const { setTopic } = useTopic();

  const sidebarItems = Object.values(TOPIC_KEYS).map((key) => ({ key }));

  const handleTopicClick = (topic) => () => {
    setTopic(topic);
  };

  return {
    sidebarItems,
    handleTopicClick,
  };
};
