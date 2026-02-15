import { useSidebar } from '../../hooks/useSidebar';

export const Sidebar = () => {
  const { sidebarItems, handleTopicClick } = useSidebar();

  return (
    <aside className="h-full w-56 border-r border-gray-300 overflow-y-scroll">
      <ul>
        {sidebarItems.map(({ key }) => (
          <li key={key}>
            <button className="w-full py-3 px-4 cursor-pointer text-lg" onClick={handleTopicClick(key)}>
              {key}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};
