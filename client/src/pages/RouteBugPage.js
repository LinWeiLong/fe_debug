import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

// 3.1 路由配置与跳转异常 - 点击路由链接没反应（事件拦截）
const RouteLinkIntercept = () => {
  const handleDivClick = (e) => {
    // 错误：没有阻止事件冒泡，导致div的click事件拦截了Link的点击
    console.log('div点击事件触发');
    // 正确写法：e.stopPropagation(); 阻止事件冒泡
  };

  return (
    <div>
      <h3>点击路由链接没反应（事件拦截）</h3>
      <p>外部div添加了点击事件但未阻止冒泡，导致路由跳转被拦截</p>
      <div 
        onClick={handleDivClick} 
        style={{ 
          padding: '20px', 
          border: '1px solid #ccc', 
          cursor: 'pointer' 
        }}
      >
        <Link to="/" style={{ color: 'blue' }} onClick={(e) => e.preventDefault()}>点击这里返回首页</Link>
        <p>（点击后不会跳转，查看控制台可以看到事件被拦截）</p>
      </div>
    </div>
  );
};

// 3.1 路由配置与跳转异常 - 路由参数获取不到（未在Routes内渲染）
const UserPage = () => {
  const { userId } = useParams(); // 错误：如果此组件不在Routes内渲染，userId为undefined
  
  return (
    <div>
      <h3>路由参数获取不到示例</h3>
      <p>在真实应用中，此组件需要在Routes内渲染才能获取路由参数</p>
      <p>当前获取的userId：{userId || 'undefined'}</p>
      <p>正确的路由配置应该是：</p>
      <pre className="correct-message">
        {`// 在App.js中
<Route path="/user/:userId" element={<UserPage />} />`}
      </pre>
    </div>
  );
};

// 3.1 路由配置与跳转异常 - 路由配置错误示例组件
const WrongRouteComponent = () => {
  return (
    <div>
      <h3>这个组件由于路由配置错误，不会正常渲染</h3>
      <p>正确的路由配置应该是使用element={'<组件名 />'}而不是element={'组件名'}</p>
    </div>
  );
};

const RouteBugPage = () => {
  const [activeTab, setActiveTab] = useState('routeClick');

  return (
    <div className="bug-page">
      <h1>路由相关Bug演示</h1>
      
      <div className="tabs">
        <button 
          className={activeTab === 'routeClick' ? 'active' : ''}
          onClick={() => setActiveTab('routeClick')}
        >
          点击路由链接没反应
        </button>
        <button 
          className={activeTab === 'routeParams' ? 'active' : ''}
          onClick={() => setActiveTab('routeParams')}
        >
          路由参数获取不到
        </button>
        <button 
          className={activeTab === 'routeConfig' ? 'active' : ''}
          onClick={() => setActiveTab('routeConfig')}
        >
          路由配置错误
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'routeClick' && (
          <div>
            <h2>点击路由链接没反应示例</h2>
            <div className="bug-example">
              <RouteLinkIntercept />
            </div>
          </div>
        )}

        {activeTab === 'routeParams' && (
          <div>
            <h2>路由参数获取不到示例</h2>
            <div className="bug-example">
              <UserPage />
              <p>在真实应用中，需要在Routes组件内使用useParams钩子</p>
              <Link to="/user/123">点击这里跳转到正确配置的用户页面</Link>
            </div>
          </div>
        )}

        {activeTab === 'routeConfig' && (
          <div>
            <h2>路由配置错误示例</h2>
            <div className="bug-example">
              <h3>常见路由配置错误：</h3>
              <ul>
                <li>
                  <p>错误：<code>{'<Route path="/wrong" element={WrongRouteComponent} />'}</code></p>
                  <p>正确：<code>{'<Route path="/wrong" element={<WrongRouteComponent />} />'}</code></p>
                </li>
                <li>
                  <p>错误：忘记包裹在Routes组件内</p>
                  <p>正确：所有Route都应放在Routes组件内</p>
                </li>
                <li>
                  <p>错误：v6版本使用v5的API（如Switch、exact等）</p>
                  <p>正确：使用v6的新API（如Routes、element属性等）</p>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="debug-tips">
        <h3>调试提示</h3>
        <ul>
          <li>检查浏览器地址栏，确认点击链接后URL是否变化</li>
          <li>查看控制台是否有路由相关的错误信息</li>
          <li>确认所有路由配置都在Routes组件内</li>
          <li>确保Route组件的element属性使用正确的JSX语法</li>
          <li>使用useParams钩子时，确保组件在Routes内渲染</li>
          <li>安装React Router的浏览器扩展，查看路由配置</li>
        </ul>
      </div>
    </div>
  );
};

// 导出UserPage组件供App.js使用
export { UserPage };
export default RouteBugPage;