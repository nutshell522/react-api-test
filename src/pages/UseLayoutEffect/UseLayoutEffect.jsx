import { useLayoutEffect, useState } from 'react';

export const UseLayoutEffect = () => {
  const [data, setData] = useState(Array(3000).fill('初始資料'));

  useLayoutEffect(() => {
    // 人工阻塞機制：讓瀏覽器卡住 100ms
    const start = performance.now();
    while (performance.now() - start < 100) {
      // 這裡什麼都不做，單純消耗 CPU
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData([
      '這是useLayoutEffect資料',
      '這是useLayoutEffect資料',
      '這是useLayoutEffect資料',
      '這是useLayoutEffect資料',
      '這是useLayoutEffect資料',
      '這是useLayoutEffect資料',
    ]);
  }, []);

  return (
    <div className={data.length > 1 ? 'text-red-500' : 'text-blue-500'}>
      {data.map((item, i) => (
        <div key={i}>{item}</div>
      ))}
    </div>
  );
};
