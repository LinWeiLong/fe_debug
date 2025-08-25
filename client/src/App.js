import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import VisualBugPage from './pages/VisualBugPage';
import FunctionalBugPage from './pages/FunctionalBugPage';
import NetworkBugPage from './pages/NetworkBugPage';
import ComponentBugPage from './pages/ComponentBugPage';
import StateHookBugPage from './pages/StateHookBugPage';
import RouteBugPage from './pages/RouteBugPage';
import DomOperationBugPage from './pages/DomOperationBugPage';
import ProxyDemoPage from './pages/ProxyDemoPage';
import { UserPage } from './pages/RouteBugPage';

function Home() {
  return (
    <div className="home-page">
      <h1>前端Debug方法演示</h1>
      <p>选择左侧菜单查看不同类型的bug及其调试方法</p>
      <div className="bug-types">
        <Link to="/visual-bugs" className="bug-type-card">
          <h3>视觉错误</h3>
          <p>元素错位、颜色不匹配、字体大小不一致等</p>
        </Link>
        <Link to="/functional-bugs" className="bug-type-card">
          <h3>功能错误</h3>
          <p>按钮点击无响应、表单提交失败等</p>
        </Link>
        <Link to="/network-bugs" className="bug-type-card">
          <h3>网络错误</h3>
          <p>接口延迟、随机失败、数据不一致等</p>
        </Link>
        <Link to="/component-bugs" className="bug-type-card">
          <h3>组件相关错误</h3>
          <p>组件渲染异常、父子组件通信失败等</p>
        </Link>
        <Link to="/state-hook-bugs" className="bug-type-card">
          <h3>状态与钩子错误</h3>
          <p>useState使用错误、useEffect依赖问题等</p>
        </Link>
        <Link to="/route-bugs" className="bug-type-card">
          <h3>路由相关错误</h3>
          <p>路由跳转失败、参数获取不到等</p>
        </Link>
        <Link to="/dom-operation-bugs" className="bug-type-card">
          <h3>DOM操作错误</h3>
          <p>Refs使用异常、直接操作DOM导致冲突等</p>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/visual-bugs" element={<VisualBugPage />} />
            <Route path="/functional-bugs" element={<FunctionalBugPage />} />
            <Route path="/network-bugs" element={<NetworkBugPage />} />
            <Route path="/component-bugs" element={<ComponentBugPage />} />
            <Route path="/state-hook-bugs" element={<StateHookBugPage />} />
            <Route path="/route-bugs" element={<RouteBugPage />} />
            <Route path="/dom-operation-bugs" element={<DomOperationBugPage />} />
            <Route path="/proxy-demo" element={<ProxyDemoPage />} />
            {/* 用户页面路由，用于演示路由参数获取 */}
            <Route path="/user/:userId" element={<UserPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
