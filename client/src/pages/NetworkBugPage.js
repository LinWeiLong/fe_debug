import React, { useState, useEffect } from 'react';
import '../App.css';

const NetworkBugPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [requestCount, setRequestCount] = useState(0);
  const [useCache, setUseCache] = useState(false);
  const [cachedData, setCachedData] = useState(null);

  // 模拟网络请求
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    setRequestCount(prevCount => prevCount + 1);

    try {
      // 故意不设置错误处理的完整逻辑
      if (useCache && cachedData) {
        // 模拟从缓存获取数据
        setData(cachedData);
        setLoading(false);
        return;
      }

      // 调用服务器API，添加必要的请求头
      const response = await fetch('/api/bugs/network', {
        headers: {
          'X-Custom-Header': 'proxy-request'
        }
      });

      // 故意不处理非200状态码
      const result = await response.json();

      if (result.success) {
        setData(result.data);
        setCachedData(result.data);
      } else {
        // 故意不提供具体错误信息
        setError('请求失败');
      }
    } catch (err) {
      // 故意捕获所有错误但不提供详细信息
      setError('网络错误');
    } finally {
      setLoading(false);
    }
  };

  // 组件挂载时获取数据
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <h1>网络错误 Debug 演示</h1>
      <p>本页面展示了常见的网络错误及其调试方法</p>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={fetchData}
          disabled={loading}
          className="refresh-button"
        >
          {loading ? '加载中...' : '刷新数据'}
        </button>
        <div style={{ margin: '10px 0' }}>
          <label>
            <input
              type="checkbox"
              checked={useCache}
              onChange={() => setUseCache(!useCache)}
            />
            使用缓存数据
          </label>
        </div>
        <p>请求次数: {requestCount}</p>
      </div>

      {loading && <div className="loading-spinner">加载中...</div>}

      {error && (
        <div className="error-message">
          <h3>错误:</h3>
          <p>{error}</p>
        </div>
      )}

      {data && (
        <div className="data-container">
          <h2>{data.title}</h2>
          <p>{data.description}</p>
          <ul>
            {data.items.map(item => (
              <li key={item.id}>
                {item.name} - 严重性: {item.severity}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="debug-tips">
        <h3>调试提示：</h3>
        <ul>
          <li>使用网络面板检查请求状态和响应</li>
          <li>查看请求头和响应头是否正确</li>
          <li>检查跨域设置是否正确</li>
          <li>模拟不同的网络条件（慢速3G、离线等）</li>
          <li>添加超时处理避免请求长时间挂起</li>
        </ul>
      </div>
    </div>
  );
};

export default NetworkBugPage;