import { TOPIC_KEYS } from '@/constants/topicKeys';
import { useTopic } from '@/hooks/useTopic';
import { UseLayoutEffectPage } from './UseLayoutEffect';

export const Pages = () => {
  const { topic } = useTopic();

  switch (topic) {
    case TOPIC_KEYS.USE_LAYOUT_EFFECT:
      return <UseLayoutEffectPage />;

    default:
      return null;
  }
};
