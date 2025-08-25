import React, { useState } from 'react';

// 1.1 组件渲染异常 - 组件不显示（错误的导出导入）
export const UserCard = () => {
  return (
    <div className="user-card">
      <h3>用户卡片</h3>
      <p>这个组件由于导出导入错误，不会在页面上显示</p>
    </div>
  );
};

// 1.1 组件渲染异常 - 重复渲染（React状态异步更新）
const CountButton = () => {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1); // 由于React状态更新是异步的，两次setCount用同一count值，最终只加1
  };

  return (
    <div>
      <h3>计数按钮（状态异步更新问题）</h3>
      <p>点击按钮，预期count+2，实际只+1</p>
      <button onClick={handleClick}>点击计数: {count}</button>
    </div>
  );
};

// 1.1 组件渲染异常 - 条件渲染错误（漏写return）
const ShowText = ({ isShow }) => {
  if (isShow) {
    <p>显示文本</p>; // 漏写return，组件返回undefined
  } else {
    <p>隐藏文本</p>; // 漏写return，组件返回undefined
  }
};

// 1.2 父子组件通信异常 - 父传子失败（props解构错误）
const Child = ({ userName }) => {
  return (
    <div style={{
      border: '1px solid red',
      padding: '10px',
      borderRadius: '5px',
      marginBottom: '20px'
    }}>
      <p>我是红色边框的子组件， 我接受userName</p>
      <p>子组件显示的名字：{userName}</p>; // 错误地使用了userName，父组件传的是name
    </div>
  );
};

const Parent = () => {
  const [name] = useState("张三");
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      borderRadius: '5px',
      marginBottom: '20px'
    }}>
      <h3>父子组件通信 - 父传子失败（props解构错误）</h3>
      <p>父组件传递name="张三"，子组件错误地用userName接收</p>
      <p>父组件灰色边框， 给子组件入参是 name</p>
      <Child name={name} />
    </div>
  );
};

// 1.2 父子组件通信异常 - 子传父失败（直接调用函数而非触发调用）
const ChildToParentError = ({ onChangeName }) => {
  return (
    <div>
      <button onClick={onChangeName("刘禅")}>错误地修改名字</button>
    </div>
  );
};
const ChildToParent = ({ onChangeName }) => {
  return (
    <div>
      <button onClick={() => onChangeName("关羽" + new Date().getTime())}>正确地修改名字</button>
    </div>
  );
};

const ParentReceive = () => {
  const [name, setName] = useState("刘备");
  const [name2, setName2] = useState("关羽");
  return (
    <div>
      <p>父组件当前名字+错误修改：{name}</p>
      <p>父组件当前名字+正确修改：{name2}</p>
      <h3>父子组件通信 - 子传父失败（直接调用函数）</h3>
      <p>按钮的onClick直接调用了函数，导致页面加载就触发，点击反而没反应</p>
      <ChildToParentError onChangeName={(newName) => {
        console.log('子组件调用了修改名字函数', newName);
        setName(newName);
      }} />
      <ChildToParent onChangeName={(newName) => {
        console.log('子组件调用了修改名字函数', newName);
        setName2(newName);
      }} />
    </div>
  );
};

const ComponentBugPage = () => {
  const [activeTab, setActiveTab] = useState('componentRender');

  return (
    <div className="bug-page">
      <h1>组件相关Bug演示</h1>

      <div className="tabs">
        <button
          className={activeTab === 'componentRender' ? 'active' : ''}
          onClick={() => setActiveTab('componentRender')}
        >
          组件渲染异常
        </button>
        <button
          className={activeTab === 'parentChild' ? 'active' : ''}
          onClick={() => setActiveTab('parentChild')}
        >
          父子组件通信异常
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'componentRender' && (
          <div>
            <h2>组件渲染异常示例</h2>

            <div className="bug-example">
              <h3>1. 组件不显示（错误的导出导入）</h3>
              <p>UserCard组件使用export const导出，但导入时错误地使用了默认导入</p>
              <p className="error-message" dangerouslySetInnerHTML={{ __html: '// 错误：import UserCard from \'./UserCard\'' }}></p>
              <p className="correct-message" dangerouslySetInnerHTML={{ __html: '// 正确：import {UserCard } from \'./UserCard\'' }}></p>
              <UserCard />
            </div>

            <div className="bug-example">
              <CountButton />
            </div>

            <div className="bug-example">
              <h3>3. 条件渲染错误（漏写return）</h3>
              <p>ShowText组件使用if-else做条件渲染时漏写了return关键字</p>
              <p>下面有个组件返回undefined，页面显示空白：</p>
              <ShowText isShow={true} />
              <p>上面有个组件返回undefined，页面显示空白</p>

            </div>
          </div>
        )}

        {activeTab === 'parentChild' && (
          <div>
            <h2>父子组件通信异常示例</h2>

            <div className="bug-example">
              <Parent />
            </div>

            <div className="bug-example">
              <ParentReceive />
            </div>
          </div>
        )}
      </div>

      <div className="debug-tips">
        <h3>调试提示</h3>
        <ul>
          <li>使用React Developer Tools查看组件是否正确挂载</li>
          <li>检查组件导出和导入方式是否匹配</li>
          <li>确认条件渲染时是否正确返回JSX</li>
          <li>在React Developer Tools的"Components"面板查看props和state</li>
          <li>注意React状态更新是异步的，避免在同一渲染周期内多次更新同一状态</li>
        </ul>
      </div>
    </div>
  );
};

export default ComponentBugPage;