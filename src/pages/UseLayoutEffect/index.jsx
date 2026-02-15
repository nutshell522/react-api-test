import { TabsContent } from '@/components/ui/tabs';
import { useTab } from '@/hooks/useTab';
import { useEffect } from 'react';
import { UseLayoutEffect } from './UseLayoutEffect';
import { UseEffect } from './UseEffect';

export const UseLayoutEffectPage = () => {
  const { setTabs } = useTab();

  useEffect(() => {
    setTabs(['useLayoutEffect', 'useEffect']);
  }, [setTabs]);

  return (
    <>
      <TabsContent value="useLayoutEffect">
        <UseLayoutEffect />
      </TabsContent>
      <TabsContent value="useEffect">
        <UseEffect />
      </TabsContent>
    </>
  );
};
