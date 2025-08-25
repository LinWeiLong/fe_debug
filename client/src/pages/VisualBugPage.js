import React, { useState } from 'react';
import '../App.css';

const VisualBugPage = () => {
  const [activeTab, setActiveTab] = useState('misalignment');

  // 故意的视觉错误样式
  const buggyStyles = {
    misalignment: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      width: '100%',
    },
    colorMismatch: {
      color: '#ff0000', // 应为品牌红色，但实际是纯红色
      backgroundColor: '#00ff00', // 应为浅灰色，但实际是亮绿色
    },
    fontSizeInconsistency: {
      fontSize: '16px',
    },
    // 故意错误的组件
    buggyButton: {
      padding: '10px 20px',
      margin: '0 5px',
      border: '2px solid #000',
      cursor: 'pointer',
      backgroundColor: activeTab === 'misalignment' ? '#fff' : '#ccc',
    },
    buggyCard: {
      width: '250px',
      height: '150px',
      border: '2px dashed #ff6b6b',
      padding: '15px',
      margin: '10px',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.1)',
      backgroundColor: '#fff',
      // 故意的明显错位
      transform: 'translateX(20px) translateY(10px) rotate(1deg)',
    },
    buggyText: {
      // 故意的字体大小不一致
      fontSize: Math.random() > 0.5 ? '14px' : '18px',
    },
  };

  return (
    <div className="container">
      <h1>视觉错误 Debug 演示</h1>
      <p>本页面展示了常见的视觉错误及其调试方法</p>

      <div style={{ marginBottom: '20px' }}>
        <button
          style={buggyStyles.buggyButton}
          onClick={() => setActiveTab('misalignment')}
        >
          元素错位
        </button>
        <button
          style={buggyStyles.buggyButton}
          onClick={() => setActiveTab('colorMismatch')}
        >
          颜色不匹配
        </button>
        <button
          style={buggyStyles.buggyButton}
          onClick={() => setActiveTab('fontSize')}
        >
          字体大小不一致
        </button>
      </div>

      {activeTab === 'misalignment' && (
        <div style={buggyStyles.misalignment}>
          <h2>元素错位示例</h2>
          <p>以下卡片故意设置了错误的transform属性，导致明显错位</p>
          <div style={{...buggyStyles.buggyCard, transform: 'translateX(20px) translateY(10px) rotate(1deg)'}}>
            <h3>卡片 1</h3>
            <p>这是一个故意错位的卡片</p>
          </div>
          <div style={{...buggyStyles.buggyCard, transform: 'translateX(-10px) translateY(20px) rotate(-2deg)'}}>
            <h3>卡片 2</h3>
            <p>注意这个卡片与其他卡片的对齐问题</p>
          </div>
          <div style={{...buggyStyles.buggyCard, transform: 'translateX(30px) translateY(-5px) rotate(1.5deg)'}}>
            <h3>卡片 3</h3>
            <p>使用浏览器开发者工具检查错位原因</p>
          </div>
        </div>
      )}

      {activeTab === 'colorMismatch' && (
        <div style={buggyStyles.colorMismatch}>
          <h2>颜色不匹配示例</h2>
          <p>这段文本和背景颜色故意设置为不符合品牌规范的颜色</p>
          <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#0000ff' }}>
            <p style={{ color: '#ffff00' }}>这段文本的颜色与背景色对比度不够，影响可读性</p>
          </div>
        </div>
      )}

      {activeTab === 'fontSize' && (
        <div>
          <h2>字体大小不一致示例</h2>
          <p>以下段落的字体大小故意设置为明显不同的大小</p>
          <p style={{ fontSize: '14px' }}>这是第一段文本，字体大小明显较小</p>
          <p style={{ fontSize: '20px' }}>这是第二段文本，字体大小适中</p>
          <p style={{ fontSize: '28px' }}>这是第三段文本，字体大小明显较大</p>
        </div>
      )}

      <div className="debug-tips">
        <h3>调试提示：</h3>
        <ul>
          <li>使用浏览器开发者工具（F12）检查元素样式</li>
          <li>查看计算样式面板，找出继承的样式</li>
          <li>检查CSS选择器的优先级</li>
          <li>使用元素定位功能查找错位原因</li>
        </ul>
      </div>
    </div>
  );
};

export default VisualBugPage;