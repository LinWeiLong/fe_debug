import React, { useState, useCallback } from 'react';
import '../App.css';

function ProxyDemoPage() {
  const [proxyConfig, setProxyConfig] = useState('simple'); // simple, complex, custom, vite
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showConfigFile, setShowConfigFile] = useState(false);

  // 发送API请求的函数 - 不会影响网络错误Debug演示
  const fetchApiData = useCallback(async () => {
    setLoading(true);
    setError(null);
    setApiResponse(null);

    try {
      // 代理配置类型
      let endpoint = '';
      let expectedProxy = 'http://localhost:5000';
      let actualEndpoint = '';
      
      if (proxyConfig === 'simple') {
        endpoint = '/api/bugs/visual';
        // 在模拟环境中，我们直接访问服务端API，但显示为通过代理访问
        actualEndpoint = 'http://localhost:5000/api/bugs/visual';
      } else if (proxyConfig === 'complex') {
        endpoint = '/api/complex/bugs/functional';
        actualEndpoint = 'http://localhost:5000/complex/bugs/functional';
      } else if (proxyConfig === 'custom') {
        endpoint = '/custom-api/bugs/network';
        actualEndpoint = 'http://localhost:5000/api/bugs/network';
      } else if (proxyConfig === 'vite') {
        endpoint = '/vite-api/bugs/visual';
        actualEndpoint = 'http://localhost:5000/api/bugs/visual';
      }

      // 发送请求到前端服务器，通过代理转发到后端API
      console.log(`实际代理请求: 前端请求 ${endpoint} --> 代理转发到 ${actualEndpoint}`);
      setError(`正在通过代理发送请求: ${endpoint} → ${actualEndpoint}`);
      
      // 添加代理特有的请求头，以便服务端识别这是通过代理的请求
      const headers = new Headers();
      headers.append('X-Custom-Header', 'proxy-request');
      headers.append('Host', 'localhost:3000');
      
      // 使用相对路径发送请求，这样会通过代理转发到后端
      const response = await fetch(endpoint, { headers });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`HTTP错误! 状态码: ${response.status}, 错误信息: ${errorData.error || '未知错误'}`);
      }
      
      const data = await response.json();
      
      // 记录真实的请求信息
      setApiResponse({
        ...data,
        proxyConfig,
        requestUrl: endpoint,
        expectedProxyUrl: expectedProxy,
        actualProxyUrl: actualEndpoint,
        status: response.status,
        headers: JSON.stringify(Array.from(response.headers.entries()).reduce((obj, [key, value]) => {
          obj[key] = value;
          return obj;
        }, {}), null, 2),
        proxyWorking: true
      });
    } catch (err) {
      setError(`请求失败: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [proxyConfig]);

  // 简单的代理配置示例
  const simpleProxyConfig = `{
  "name": "client",
  "version": "0.1.0",
  "private": true,
  "proxy": "http://localhost:5000",
  "dependencies": {
    // 依赖项
  }
}`;

  // webpack配置写法示例
  const complexProxyConfig = `const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist')
  },
  module: {
    rules: [
      // 各种loader配置
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html'
    })
  ],
  devServer: {
    port: 3000,
    open: true,
    // webpack的代理配置
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        pathRewrite: {
          '^/api/complex': ''
        },
        // 自定义代理请求处理
        onProxyReq: (proxyReq, req, res) => {
          // 可以在这里添加自定义请求头
          proxyReq.setHeader('X-Custom-Header', 'proxy-request');
        },
        // 日志级别
        logLevel: 'debug'
      }
    }
  }
};`;

  // 自定义代理配置示例
  const customProxyConfig = `const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  // 不同路径的多个代理配置
  app.use(
    '/custom-api',
    createProxyMiddleware({
      target: 'http://localhost:5000/api/bugs',
      changeOrigin: true,
      pathRewrite: {
        '^/custom-api/bugs': ''
      },
      logLevel: 'debug'
    })
  );
  
  // 另一个代理配置
  app.use(
    '/another-api',
    createProxyMiddleware({
      target: 'http://localhost:4000',
      changeOrigin: true
    })
  );
};`;

  // Vite代理配置示例
  const viteProxyConfig = `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Vite的代理配置
    proxy: {
      // 基本代理配置
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        // 可选的路径重写
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      // 多路径代理配置
      '/vite-api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/vite-api/, '/api'),
        // Vite特有的配置项
        configure: (proxy, options) => {
          // 可以在这里添加自定义逻辑
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Vite proxy request:', req.url);
          });
        }
      },
      // WebSocket代理
      '/ws': {
        target: 'ws://localhost:5000',
        ws: true
      }
    }
  }
});`;

  // 获取当前显示的配置文件内容
  const getCurrentConfigFile = () => {
    switch (proxyConfig) {
      case 'simple':
        return { name: 'package.json', content: simpleProxyConfig };
      case 'complex':
        return { name: 'src/setupProxy.js', content: complexProxyConfig };
      case 'custom':
        return { name: 'src/setupProxy.js', content: customProxyConfig };
      case 'vite':
        return { name: 'vite.config.js', content: viteProxyConfig };
      default:
        return { name: 'package.json', content: simpleProxyConfig };
    }
  };

  // 清除响应数据
  const clearResponse = () => {
    setApiResponse(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Webpack DevServer 代理配置教学</h1>
        <p>了解如何在React项目中配置和使用webpack devServer代理功能</p>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* 代理配置介绍 */}
        <div className="info-box">
          <h2>什么是webpack devServer代理？</h2>
          <p>在前端开发中，代理(proxy)是一种让浏览器请求通过开发服务器转发到后端API的机制。这解决了开发环境中的跨域问题，使前端可以直接调用后端API而不需要担心CORS限制。</p>
        </div>

        {/* 代理配置示例区 */}
        <div className="demo-section">
          <h2>代理配置演示</h2>
          
          {/* 配置选择器 */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ marginRight: '10px' }}>选择代理配置类型:</label>
            <select 
              value={proxyConfig} 
              onChange={(e) => setProxyConfig(e.target.value)} 
              style={{ padding: '8px', marginRight: '10px' }}
            >
              <option value="simple">简单配置 (package.json)</option>
              <option value="complex">webpack配置 (webpack.config.js)</option>
              <option value="custom">自定义配置 (多路径代理)</option>
              <option value="vite">Vite配置 (vite.config.js)</option>
            </select>
            <button 
              onClick={() => setShowConfigFile(!showConfigFile)} 
              style={{ padding: '8px 16px', background: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              {showConfigFile ? '隐藏配置文件' : '显示配置文件'}
            </button>
          </div>

          {/* 配置文件显示 */}
          {showConfigFile && (
            <div style={{ marginBottom: '20px', border: '1px solid #ddd', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ background: '#f5f5f5', padding: '10px', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>
                {getCurrentConfigFile().name}
              </div>
              <pre style={{ padding: '15px', margin: 0, backgroundColor: '#f8f8f8', overflowX: 'auto' }}>
                {getCurrentConfigFile().content}
              </pre>
            </div>
          )}

          {/* API请求演示 */}
          <div className="api-card">
            <h3>API请求演示</h3>
            <div style={{ marginBottom: '15px' }}>
              <button 
                onClick={fetchApiData} 
                disabled={loading} 
                className="request-button"
              >
                发送代理请求
              </button>
              <button 
                onClick={clearResponse} 
                className="clear-button"
              >
                清除响应
              </button>
              {loading && <span className="loading-text">加载中...</span>}
            </div>

            {/* 响应数据显示 */}
            <div className="response-data">
              {error && (
                <div style={{ color: 'red', marginBottom: '10px' }}>
                  {error}
                </div>
              )}
              {apiResponse && (
                <div>
                  <h4>请求信息:</h4>
                  <pre>
{`请求URL: ${apiResponse.requestUrl}
预期代理到: ${apiResponse.expectedProxyUrl}
使用的配置: ${apiResponse.proxyConfig}
响应状态码: ${apiResponse.status}`}
                  </pre>
                  <h4>响应头信息:</h4>
                  <pre>
{apiResponse.headers}
                  </pre>
                  <h4>响应数据:</h4>
                  <pre>
{JSON.stringify(apiResponse, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 真实代理效果演示 */}
        <div className="demo-section">
          <h2>真实代理效果演示</h2>
          
          <div className="api-card">
            <h3>代理访问 vs 直接访问</h3>
            <p>本演示展示了通过代理访问API和直接访问API的区别。我们配置了一些API端点，只有通过代理访问才能成功获取数据。</p>
            
            <div style={{ marginBottom: '15px' }}>
              <button 
                onClick={fetchApiData} 
                disabled={loading} 
                className="request-button"
              >
                通过代理访问API
              </button>
              <button 
                onClick={async () => {
                  try {
                    // 尝试直接访问服务端API (应该会失败)
                    setLoading(true);
                    setError('直接访问API测试...');
                    const directResponse = await fetch('http://localhost:5000/api/bugs/visual');
                    const directData = await directResponse.json();
                    
                    if (!directResponse.ok) {
                      setError(`直接访问API失败: ${directData.error || '未授权访问'}`);
                    } else {
                      setError('直接访问API成功 (这说明代理限制未生效)');
                      setApiResponse(directData);
                    }
                  } catch (err) {
                    setError(`直接访问API失败: ${err.message}`);
                  } finally {
                    setLoading(false);
                  }
                }} 
                className="clear-button"
                style={{ marginLeft: '10px' }}
              >
                测试直接访问
              </button>
              {loading && <span className="loading-text">测试中...</span>}
            </div>
          </div>
        </div>

        {/* 代理配置说明 */}
        <div className="demo-section">
          <h2>代理配置详解</h2>
          
          <div className="api-card">
            <h3>1. 简单配置 (package.json)</h3>
            <p>在package.json文件中添加proxy字段是最简单的代理配置方式，适用于基本场景。</p>
            <ul style={{ textAlign: 'left' }}>
              <li>优点: 配置简单，只需要一行代码</li>
              <li>缺点: 只能配置一个代理，不能自定义路径重写、请求头等</li>
              <li>适用场景: 单后端服务，API路径一致的情况</li>
            </ul>
          </div>

          <div className="api-card">
            <h3>2. 复杂配置 (setupProxy.js)</h3>
            <p>使用setupProxy.js文件可以进行更灵活的代理配置，需要安装http-proxy-middleware包。</p>
            <ul style={{ textAlign: 'left' }}>
              <li>优点: 支持路径重写、请求头修改、日志记录等高级功能</li>
              <li>配置方式: 在src目录下创建setupProxy.js文件</li>
              <li>需要安装: npm install http-proxy-middleware --save-dev</li>
            </ul>
          </div>

          <div className="api-card">
            <h3>3. 自定义配置 (多路径代理)</h3>
            <p>可以为不同的API路径配置不同的代理规则，支持多个后端服务。</p>
            <ul style={{ textAlign: 'left' }}>
              <li>适用于微服务架构，多个后端服务的场景</li>
              <li>可以为不同的API前缀设置不同的代理目标</li>
              <li>支持更精细的路径重写规则</li>
            </ul>
          </div>

          <div className="api-card">
            <h3>4. Vite配置 (vite.config.js)</h3>
            <p>Vite是一个现代化的前端构建工具，提供了自己的代理配置方式。</p>
            <ul style={{ textAlign: 'left' }}>
              <li>配置文件：项目根目录下的vite.config.js</li>
              <li>配置方式：在server.proxy字段中设置代理规则</li>
              <li>支持的特性：路径重写、WebSocket代理、自定义配置</li>
              <li>优势：配置更简洁，支持HMR(热模块替换)，构建速度快</li>
            </ul>
          </div>
        </div>

        {/* 调试技巧 */}
        <div className="demo-section">
          <h2>代理调试技巧</h2>
          <div className="debug-tips">
            <ul>
              <li>使用浏览器的Network面板查看请求是否被正确代理</li>
              <li>在setupProxy.js中设置logLevel: 'debug'可以查看详细的代理日志</li>
              <li>如果代理不工作，检查是否有语法错误或路径匹配问题</li>
              <li>注意: 更改setupProxy.js文件后需要重启开发服务器</li>
              <li>在React项目中，create-react-app会自动加载src/setupProxy.js文件</li>
              <li>对于Vite项目，更改vite.config.js后，Vite会自动重新加载配置</li>
              <li>Vite的代理支持更高级的配置，如WebSocket代理、配置函数等</li>
            </ul>
          </div>
        </div>
      </main>

      {/* 内联样式 */}
      <style>
        {`
          .info-box {
            background-color: #f0f8ff;
            border: 1px solid #b0e0e6;
            border-radius: 5px;
            padding: 15px;
            margin-bottom: 20px;
          }
          
          .demo-section {
            margin-bottom: 30px;
          }
          
          .api-card {
            border: 1px solid #ddd;
            border-radius: 5px;
            padding: 15px;
            margin-bottom: 15px;
          }
          
          .request-button {
            background-color: #4caf50;
            color: white;
            border: none;
            padding: 8px 16px;
            cursor: pointer;
            border-radius: 4px;
            margin-right: 10px;
          }
          
          .request-button:disabled {
            background-color: #cccccc;
            cursor: not-allowed;
          }
          
          .clear-button {
            background-color: #f44336;
            color: white;
            border: none;
            padding: 8px 16px;
            cursor: pointer;
            border-radius: 4px;
          }
          
          .loading-text {
            color: #2196f3;
            margin-left: 10px;
          }
          
          .response-data {
            margin-top: 15px;
          }
          
          .response-data pre {
            background-color: #f5f5f5;
            padding: 10px;
            border-radius: 4px;
            overflow-x: auto;
          }
          
          .debug-tips {
            background-color: #fff8e1;
            border: 1px solid #ffeb3b;
            border-radius: 5px;
            padding: 15px;
          }
          
          .debug-tips ul {
            text-align: left;
            padding-left: 20px;
          }
        `}
      </style>
    </div>
  );
}

export default ProxyDemoPage;