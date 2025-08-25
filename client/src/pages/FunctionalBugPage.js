import React, { useState } from 'react';
import '../App.css';

const FunctionalBugPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });
  const [submissionStatus, setSubmissionStatus] = useState('');
  const [count, setCount] = useState(0);

  // 故意有问题的表单提交处理函数
  const handleSubmit = (e) => {
    e.preventDefault();
    // 故意不检查表单有效性
    if (formData.name && formData.email) {
      // 故意设置一个永远不会执行的条件
      if (false) {
        setSubmissionStatus('提交成功！');
      } else {
        // 模拟提交失败，但不给出明确原因
        setSubmissionStatus('提交失败，请重试');
      }
    } else {
      setSubmissionStatus('请填写所有字段');
    }
  };

  // 故意有问题的计数器函数
  const incrementCount = () => {
    // 故意不更新状态
    console.log('按钮被点击了，但计数不会增加');
  };

  // 故意有问题的输入处理函数
  const handleChange = (e) => {
    const { name, value } = e.target;
    // 故意不更新对应的表单字段
    if (name === 'email') {
      setFormData({...formData, email: value});
    }
    // 注意：忽略了name字段的更新
  };

  return (
    <div className="container">
      <h1>功能错误 Debug 演示</h1>
      <p>本页面展示了常见的功能错误及其调试方法</p>

      <div className="bug-section">
        <h2>按钮点击无响应</h2>
        <p>点击下面的按钮，计数器应该增加，但实际上不会</p>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <button onClick={incrementCount} className="buggy-button">点击增加计数</button>
          <span style={{ marginLeft: '10px' }}>计数: {count}</span>
        </div>
      </div>

      <div className="bug-section">
        <h2>表单提交失败</h2>
        <form onSubmit={handleSubmit} className="buggy-form">
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="name">姓名:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="请输入姓名"
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="email">邮箱:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="请输入邮箱"
            />
          </div>
          <button type="submit">提交</button>
        </form>
        {submissionStatus && <p className="status-message">{submissionStatus}</p>}
      </div>

      <div className="debug-tips">
        <h3>调试提示：</h3>
        <ul>
          <li>使用console.log()输出变量值和执行流程</li>
          <li>检查事件监听器是否正确绑定</li>
          <li>使用浏览器断点调试，逐行执行代码</li>
          <li>检查状态更新是否正确触发重新渲染</li>
          <li>验证函数参数是否正确传递</li>
        </ul>
      </div>
    </div>
  );
};

export default FunctionalBugPage;