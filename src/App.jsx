import { Layout } from './components/layout/Layout';
import { TabProvider } from './contexts/TabContexts';
import { TopicProvider } from './contexts/TopicContexts';
import { SelectedTabProvider } from './contexts/SelectedTabContext';
import { Pages } from './pages';

function App() {
  return (
    <TopicProvider>
      <TabProvider>
        <SelectedTabProvider>
          <Layout>
            <Pages />
          </Layout>
        </SelectedTabProvider>
      </TabProvider>
    </TopicProvider>
  );
}

export default App;
