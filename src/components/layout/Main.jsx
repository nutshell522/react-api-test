import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTab } from '@/hooks/useTab';

export const Main = ({ children }) => {
  const { tabs } = useTab();

  const renderTabs = () => {
    return (
      <>
        {tabs.map((tab) => (
          <TabsTrigger key={tab} value={tab}>
            {tab}
          </TabsTrigger>
        ))}
      </>
    );
  };

  const renderTabsAndPage = () => {
    return (
      <Tabs defaultValue={tabs[0]} className="w-full">
        <TabsList>{renderTabs(tabs)}</TabsList>
        {children}
      </Tabs>
    );
  };

  return <main className="bg-gray-100 w-full">{renderTabsAndPage()}</main>;
};
