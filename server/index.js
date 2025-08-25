const path = require('path');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// 中间件
app.use(express.json());

// 为静态文件服务 - 但不提供index.html以强制使用代理
app.use('/static', express.static(path.join(__dirname, 'public')));

// 中间件：检查是否通过代理访问
const requireProxyAccess = (req, res, next) => {
  // 检查是否有代理特有的请求头
  const isProxyRequest = req.headers['x-custom-header'] === 'proxy-request' || 
                       req.headers['host'] === 'localhost:3000';
                         
  if (isProxyRequest) {
    next(); // 允许通过代理的请求
  } else {
    res.status(403).json({
      success: false,
      error: '此API端点需要通过代理访问，请从客户端应用访问'
    });
  }
};

// API路由
// 需要通过代理访问的API端点
app.get('/api/bugs/visual', requireProxyAccess, (req, res) => {
  // 模拟视觉错误数据
  res.json({
    success: true,
    data: {
      title: '视觉错误示例',
      description: '这个接口返回用于演示视觉错误的数据',
      items: [
        { id: 1, name: '错位元素', severity: '高' },
        { id: 2, name: '颜色不匹配', severity: '中' },
        { id: 3, name: '字体大小不一致', severity: '低' }
      ]
    },
    accessedViaProxy: true,
    requestHeaders: req.headers
  });
});

// 添加专门用于webpack复杂配置的API端点
app.get('/complex/bugs/functional', requireProxyAccess, (req, res) => {
  res.json({
    success: true,
    data: {
      title: '功能错误示例(通过webpack代理访问)',
      description: '这个接口需要通过webpack的代理配置才能访问',
      items: [
        { id: 1, name: '按钮点击无响应', severity: '高' },
        { id: 2, name: '表单提交失败', severity: '高' },
        { id: 3, name: '数据计算错误', severity: '中' }
      ]
    },
    accessedViaProxy: true,
    proxyType: 'webpack-complex',
    requestHeaders: req.headers
  });
});

// 添加专门用于自定义配置的API端点
app.get('/api/bugs/functional', requireProxyAccess, (req, res) => {
  // 模拟功能错误数据
  res.json({
    success: true,
    data: {
      title: '功能错误示例',
      description: '这个接口返回用于演示功能错误的数据',
      items: [
        { id: 1, name: '按钮点击无响应', severity: '高' },
        { id: 2, name: '表单提交失败', severity: '高' },
        { id: 3, name: '数据计算错误', severity: '中' }
      ]
    }
  });
});

app.get('/api/bugs/network', requireProxyAccess, (req, res) => {
  // 随机模拟网络错误
  const shouldFail = Math.random() > 0.5;
  
  if (shouldFail) {
    // 模拟500错误
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
      accessedViaProxy: true
    });
  } else if (Math.random() > 0.5) {
    // 模拟延迟响应
    setTimeout(() => {
      res.json({
        success: true,
        data: {
          title: '网络延迟示例',
          description: '这个接口模拟了网络延迟',
          items: [
            { id: 1, name: '延迟响应', severity: '中' },
            { id: 2, name: '偶尔失败', severity: '高' },
            { id: 3, name: '数据不一致', severity: '高' }
          ]
        },
        accessedViaProxy: true,
        proxyType: 'custom',
        requestHeaders: req.headers
      });
    }, 2000);
  } else {
    // 正常响应
    res.json({
      success: true,
      data: {
        title: '网络正常示例',
        description: '这个接口模拟了正常的网络响应',
        items: [
          { id: 1, name: '正常数据', severity: '低' }
        ]
      },
      accessedViaProxy: true,
      proxyType: 'custom',
      requestHeaders: req.headers
    });
  }
});

// 添加一个公共API端点，不需要代理即可访问
app.get('/public-api', (req, res) => {
  res.json({
    success: true,
    data: {
      title: '公共API',
      description: '这个接口可以直接访问，不需要通过代理',
      tips: '要查看需要通过代理才能访问的API，请从客户端应用发起请求'
    },
    accessedViaProxy: false
  });
});

// 注意：在实际开发中，前端应用通常通过自己的开发服务器提供服务
// 这个演示项目中，客户端通过http://localhost:3000访问，服务器API通过代理访问

// 启动服务器 - 明确绑定到localhost以便客户端代理能够正确连接
app.listen(PORT, 'localhost', () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});