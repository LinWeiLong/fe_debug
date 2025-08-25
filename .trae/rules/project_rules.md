# 前端Debug方法演示项目规范文档

## 1. 项目概览

本项目是一个用于演示前端开发中常见Bug类型及其调试方法的教学型应用，旨在帮助开发者掌握前端问题排查与解决技巧。

- 展示7种不同类型的前端Bug及其调试方法
- 包含完整的前后端分离架构
- 提供直观的Bug演示和解决方案示例

## 2. 技术栈

### 前端技术栈
- React 19.1.1
- React Router 7.8.2
- React Scripts 5.0.1
- CSS (原生)

### 后端技术栈
- Node.js
- Express 4.18.2

### 开发工具
- ESLint (React官方配置)
- Jest (单元测试)
- React Testing Library

## 3. 项目结构

```
├── client/                # React前端应用
│   ├── public/            # 静态资源
│   └── src/               # 源代码
│       ├── components/    # 通用组件
│       ├── pages/         # 页面组件
│       ├── App.js         # 应用入口组件
│       └── index.js       # 渲染入口
├── server/                # Express后端服务
│   └── index.js           # 后端入口文件
```

## 4. 开发环境配置

### 安装依赖

前端依赖安装：
```bash
cd client
npm install
```

后端依赖安装：
```bash
cd server
npm install
```

### 开发服务器启动

前端开发服务器 (端口: 3000)：
```bash
cd client
npm start
```

后端开发服务器 (端口: 5000)：
```bash
cd server
npm start
```

## 5. 开发流程

### 5.1 分支管理
- 主分支：`main` (生产环境)
- 开发分支：`development` (开发环境)

### 5.2 Bug页面开发流程

1. 在`client/src/pages/`目录下创建新的Bug页面组件
2. 组件命名格式：`[Bug类型]BugPage.js` (例如：`VisualBugPage.js`)
3. 在`App.js`中导入并配置路由
4. 在`Navigation`组件中添加相应的导航链接
5. 为新Bug页面添加演示内容和调试说明
6. 如需后端API支持，在`server/index.js`中添加相应的API路由

### 5.3 调试流程

1. 启动前后端开发服务器
2. 访问 http://localhost:3000/ 查看应用
3. 选择特定的Bug类型进行调试学习
4. 查看控制台输出和代码注释了解Bug原因和解决方案

## 6. 代码规范

### 6.1 JavaScript/React规范
- 使用ES6+语法
- 遵循React Hooks规则
- 组件命名使用PascalCase
- 函数和变量命名使用camelCase
- 为关键代码添加注释说明

### 6.2 文件命名规范
- 组件文件：`PascalCase.js` (例如：`VisualBugPage.js`)
- 工具函数文件：`camelCase.js`

### 6.3 代码风格检查
- 使用项目配置的ESLint规则
- 开发前运行`npm run lint`检查代码风格

## 7. 项目特色功能

### 7.1 Bug类型演示

1. **视觉错误**：元素错位、颜色不匹配、字体大小不一致等
2. **功能错误**：按钮点击无响应、表单提交失败、数据计算错误等
3. **网络错误**：接口延迟、随机失败、数据不一致等
4. **组件相关错误**：组件渲染异常、父子组件通信失败等
5. **状态与钩子错误**：useState使用错误、useEffect依赖问题等
6. **路由相关错误**：路由跳转失败、参数获取不到等
7. **DOM操作错误**：Refs使用异常、直接操作DOM导致冲突等

### 7.2 调试提示

每个Bug页面都包含详细的调试提示和最佳实践建议，帮助开发者理解问题根源和解决方法。

## 8. API接口规范

### 8.1 基础路径
所有API接口路径前缀为 `/api`

### 8.2 接口列表

1. **视觉错误数据**：`GET /api/bugs/visual`
2. **功能错误数据**：`GET /api/bugs/functional`
3. **网络错误模拟**：`GET /api/bugs/network`

### 8.3 响应格式

成功响应：
```json
{
  "success": true,
  "data": { ... }
}
```

错误响应：
```json
{
  "success": false,
  "error": "错误信息"
}
```

## 9. 部署流程

### 9.1 前端构建

```bash
cd client
npm run build
```

构建后的文件位于`client/build/`目录。

### 9.2 整合部署

将前端构建产物复制到后端的`public`目录，然后启动后端服务即可。

## 10. 注意事项

- 本项目为教学演示用途，部分代码故意包含Bug以展示调试方法
- 请勿在生产环境中直接使用项目中的错误代码示例
- 开发过程中保持前后端服务器同时运行以获得最佳体验