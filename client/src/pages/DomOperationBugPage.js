import React, { useState, useRef, useEffect } from 'react';

// 4.1 Refs 使用异常 - Refs 获取 DOM 为 null
const NullRefExample = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    // 错误：input标签未绑定ref={inputRef}，所以inputRef.current为null
    console.log('inputRef.current:', inputRef.current);
    try {
      // 尝试访问不存在的DOM元素属性，会导致错误
      console.log('input value:', inputRef.current.value);
    } catch (error) {
      console.error('错误：', error.message);
    }
  }, []);

  return (
    <div>
      <h3>Refs 获取 DOM 为 null</h3>
      <p>input标签未绑定ref属性，导致inputRef.current为null</p>
      <p>查看控制台可以看到错误信息</p>
      {/* 错误：没有添加ref={inputRef} */}
      <input
        id="input1"
        type="text"
        placeholder="这个输入框没有绑定ref"
      />
      <p className="correct-message" dangerouslySetInnerHTML={{
        __html: '正确写法：&lt;input ref={inputRef} ... /&gt;'
      }}>
        {/* // 正确写法：&lt;input ref={inputRef} ... /&gt; */}
      </p>
    </div>
  );
};

// 4.1 Refs 使用异常 - Refs 更新不渲染
const RefUpdateNoRender = () => {
  const scrollRef = useRef(0);
  const [, setForceUpdate] = useState(0); // 用于强制更新

  const handleScroll = () => {
    scrollRef.current = window.scrollY;
    console.log('滚动高度已更新为:', scrollRef.current);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const forceRender = () => {
    setForceUpdate(prev => prev + 1); // 强制重新渲染，显示最新的scrollRef.current
  };

  return (
    <div>
      <h3>Refs 更新不渲染</h3>
      <p>useRef存储的数据变化不会触发组件重新渲染</p>
      <p>页面显示的滚动高度：{scrollRef.current}</p>
      <p>实际滚动高度（查看控制台）：{scrollRef.current}</p>
      <button onClick={forceRender}>强制渲染，显示最新滚动高度</button>
      <p>尝试滚动页面，然后点击上面的按钮查看效果</p>
      <div style={{ height: '1000px', marginTop: '20px' }}>
        <p>向下滚动...</p>
      </div>
    </div>
  );
};

// 4.2 直接操作 DOM 导致冲突 - 修改被覆盖
const DomConflictExample = () => {
  const [inputValue, setInputValue] = useState('');

  // 添加一个用于触发重新渲染的状态
  const [forceUpdate, setForceUpdate] = useState(0);

  useEffect(() => {
    // 错误：直接操作DOM修改输入框值，会被React的状态管理覆盖
    setTimeout(() => {
      const inputElement = document.getElementById('input2');
      if (inputElement) {
        inputElement.value = '直接通过DOM设置的默认值';
        console.log('DOM已直接修改输入框值');
        
        // 添加一个短暂延时后触发重新渲染，这样React就会用状态值覆盖DOM修改
        setTimeout(() => {
          console.log('触发重新渲染，React状态将覆盖DOM修改');
          setForceUpdate(prev => prev + 1);
        }, 1000);
      }
    }, 1000);
  }, []);

  return (
    <div>
      <h3>直接操作 DOM 导致冲突（修改被覆盖）</h3>
      <p>直接修改DOM后，React重新渲染时会覆盖修改</p>
      <p>观察输入框值的变化，1秒后会短暂显示"直接通过DOM设置的默认值"，但很快会被React状态覆盖</p>
      <input
        id="input2"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="React状态控制的输入框"
      />
      <p className="correct-message" dangerouslySetInnerHTML={{
        __html: '// 正确方式：使用状态设置默认值<br />// const [inputValue, setInputValue] = useState(\'默认值\');'
      }}>
      </p>
    </div>
  );
};

const DomOperationBugPage = () => {
  const [activeTab, setActiveTab] = useState('refs');

  return (
    <div className="bug-page">
      <h1>虚拟DOM与DOM操作相关Bug演示</h1>

      <div className="tabs">
        <button
          className={activeTab === 'refs' ? 'active' : ''}
          onClick={() => setActiveTab('refs')}
        >
          Refs使用异常
        </button>
        <button
          className={activeTab === 'domConflict' ? 'active' : ''}
          onClick={() => setActiveTab('domConflict')}
        >
          直接操作DOM导致冲突
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'refs' && (
          <div>
            <h2>Refs使用异常示例</h2>

            <div className="bug-example">
              <NullRefExample />
            </div>

            <div className="bug-example">
              <RefUpdateNoRender />
            </div>
          </div>
        )}

        {activeTab === 'domConflict' && (
          <div>
            <h2>直接操作DOM导致冲突示例</h2>

            <div className="bug-example">
              <DomConflictExample />
            </div>

            <div className="bug-example">
              <h3>虚拟DOM与真实DOM不一致的风险</h3>
              <p>React通过虚拟DOM管理页面渲染，直接操作真实DOM容易导致：</p>
              <ul>
                <li>React状态与DOM实际状态不一致</li>
                <li>React重新渲染时覆盖直接DOM修改</li>
                <li>难以追踪的渲染错误</li>
                <li>性能问题</li>
              </ul>
              <p>最佳实践：始终通过React状态和props来管理DOM，避免直接操作真实DOM。</p>
            </div>
          </div>
        )}
      </div>

      <div className="debug-tips">
        <h3>调试提示</h3>
        <ul>
          <li>确保在使用ref.current前，DOM元素已经挂载</li>
          <li>正确为DOM元素绑定ref属性</li>
          <li>理解useRef用于存储不触发渲染的数据</li>
          <li>如需基于refs数据更新UI，需结合状态更新</li>
          <li>避免直接操作DOM，优先使用React状态管理</li>
          <li>使用React Developer Tools对比虚拟DOM和真实DOM</li>
        </ul>
      </div>
    </div>
  );
};

export default DomOperationBugPage;