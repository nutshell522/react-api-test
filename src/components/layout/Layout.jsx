import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Main } from './Main';

export const Layout = ({ children }) => {
  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <Header />
      <div className="h-full w-full flex">
        <Sidebar />
        <Main>{children}</Main>
      </div>
    </div>
  );
};
