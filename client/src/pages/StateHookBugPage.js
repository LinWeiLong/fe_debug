import React, { useState, useEffect } from 'react';

// 2.1 useState 状态使用错误 - 状态更新不刷新（直接赋值修改状态）
const DirectStateUpdate = () => {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    count = count + 1; // 错误：直接赋值修改状态，不会触发组件重新渲染
    console.log('直接修改后的count:', count); // 控制台会显示正确值，但页面不更新
  };

  const handleCorrectAdd = () => {
    setCount(count + 1); // 正确：使用setCount函数更新状态
  };

  return (
    <div>
      <h3>状态更新不刷新（直接赋值修改状态）</h3>
      <p>错误地直接修改状态值，不会触发组件重新渲染</p>
      <p>当前计数：{count}</p>
      <button onClick={handleAdd}>错误方式：直接修改count</button>
      <button onClick={handleCorrectAdd}>正确方式：使用setCount</button>
    </div>
  );
};

// 2.1 useState 状态使用错误 - 引用类型状态修改异常
const ReferenceStateUpdate = () => {
  const [list, setList] = useState(['苹果']);

  const handleAddFruitWrong = () => {
    list.push('香蕉'); // 错误：直接修改数组，引用地址不变
    setList(list); // React判定状态未变化，页面不更新
    console.log('错误方式添加后的列表:', list); // 控制台显示已添加，但页面不更新
  };

  const handleAddFruitCorrect = () => {
    setList([...list, '香蕉']); // 正确：创建新数组，引用地址改变
  };

  return (
    <div>
      <h3>引用类型状态修改异常（数组更新问题）</h3>
      <p>错误地直接修改数组，由于引用地址未变，React判定状态未变化</p>
      <ul>
        {list.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
      <button onClick={handleAddFruitWrong}>错误方式：直接push</button>
      <button onClick={handleAddFruitCorrect}>正确方式：创建新数组</button>
    </div>
  );
};

// 2.2 useEffect 钩子使用异常 - 重复执行（漏写依赖数组）
const InfiniteEffect = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 错误：漏写依赖数组，组件每次渲染都执行useEffect
    // 这里模拟网络请求，但实际使用时会导致无限循环
    console.log('useEffect执行了');
    setLoading(true);
    // 模拟网络请求
    setTimeout(() => {
      setData({ name: '示例数据' });
      setLoading(false);
    }, 500);
    // 正确写法应该是：}, [依赖项]);
  });

  return (
    <div>
      <h3>useEffect重复执行（漏写依赖数组）</h3>
      <p>useEffect漏写依赖数组，导致组件每次渲染都执行</p>
      <p>查看控制台可以看到重复执行的日志</p>
      {loading ? <p>加载中...</p> : <p>数据：{data?.name}</p>}
    </div>
  );
};

// 2.2 useEffect 钩子使用异常 - 依赖缺失导致获取旧值
const MissingDependency = () => {
  const [count, setCount] = useState(0);
  const [effectCount, setEffectCount] = useState(0);

  useEffect(() => {
    // 错误：useEffect中使用了count状态，但未添加到依赖数组
    console.log('当前count:', count); // 即使count变化，这里打印的始终是初始值0
    setEffectCount(prev => prev + 1);
  }, []); // 依赖数组为空，只在组件挂载时执行一次

  return (
    <div>
      <h3>useEffect依赖缺失导致获取旧值</h3>
      <p>useEffect依赖数组中未包含使用的状态，导致获取的是旧值</p>
      <p>当前count: {count}</p>
      <p>useEffect执行次数: {effectCount}</p>
      <button onClick={() => setCount(count + 1)}>增加count</button>
      <p className="correct-message" dangerouslySetInnerHTML={{
        __html: '正确写法: useEffect(() => { /* 代码 */ }, [count]);'
      }}></p>
    </div>
  );
};

const StateHookBugPage = () => {
  const [activeTab, setActiveTab] = useState('useState');

  return (
    <div className="bug-page">
      <h1>状态与钩子相关Bug演示</h1>

      <div className="tabs">
        <button
          className={activeTab === 'useState' ? 'active' : ''}
          onClick={() => setActiveTab('useState')}
        >
          useState状态使用错误
        </button>
        <button
          className={activeTab === 'useEffect' ? 'active' : ''}
          onClick={() => setActiveTab('useEffect')}
        >
          useEffect钩子使用异常
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'useState' && (
          <div>
            <h2>useState状态使用错误示例</h2>

            <div className="bug-example">
              <DirectStateUpdate />
            </div>

            <div className="bug-example">
              <ReferenceStateUpdate />
            </div>
          </div>
        )}

        {activeTab === 'useEffect' && (
          <div>
            <h2>useEffect钩子使用异常示例</h2>

            <div className="bug-example">
              <InfiniteEffect />
            </div>

            <div className="bug-example">
              <MissingDependency />
            </div>
          </div>
        )}
      </div>

      <div className="debug-tips">
        <h3>调试提示</h3>
        <ul>
          <li>始终使用状态更新函数修改状态，不要直接赋值</li>
          <li>修改引用类型状态（数组、对象）时，创建新的引用（使用展开运算符等）</li>
          <li>为useEffect添加正确的依赖数组，避免重复执行或获取旧值</li>
          <li>使用ESLint的react-hooks/exhaustive-deps规则检查依赖项</li>
          <li>使用React Developer Tools的Profiler面板记录组件渲染次数</li>
        </ul>
      </div>
    </div>
  );
};

export default StateHookBugPage;