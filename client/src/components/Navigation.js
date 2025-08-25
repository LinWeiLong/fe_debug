import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <ul>
        <li>
          <Link to="/">首页</Link>
        </li>
        <li>
          <Link to="/visual-bugs">视觉错误</Link>
        </li>
        <li>
          <Link to="/functional-bugs">功能错误</Link>
        </li>
        <li>
          <Link to="/network-bugs">网络错误</Link>
        </li>
        <li>
          <Link to="/component-bugs">组件相关错误</Link>
        </li>
        <li>
          <Link to="/state-hook-bugs">状态与钩子错误</Link>
        </li>
        <li>
          <Link to="/route-bugs">路由相关错误</Link>
        </li>
        <li>
          <Link to="/dom-operation-bugs">DOM操作错误</Link>
        </li>
        <li>
          <Link to="/proxy-demo">接口代理演示</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;