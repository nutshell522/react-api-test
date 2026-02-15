import reactLogo from '../../assets/react.svg';
import { useTopic } from '../../hooks/useTopic';

export const Header = () => {
  const { topic } = useTopic();

  return (
    <header className="flex w-full border-b border-gray-400 py-4 px-10">
      <div className=" flex gap-2  ">
        <img src={reactLogo} className="logo react" alt="React logo" />
        <h1 className="text-2xl">React Api 測試</h1>
      </div>
      <div className="h-full flex ml-10 items-end text-gray-600">{topic && topic}</div>
    </header>
  );
};
