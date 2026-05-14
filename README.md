# 企业展示型网站

基于 Docusaurus 3 构建的现代化企业展示网站。

## 功能特性

- ✅ **首页** - 企业形象展示
- ✅ **服务项目** - 服务介绍
- ✅ **产品中心** - 产品列表和详情（自动生成）
- ✅ **博客** - 企业动态和文章（自动生成列表）
- ✅ **关于我们** - 企业介绍
- ✅ **联系方式** - 联系信息和在线留言（微信推送）
- ✅ **AI 智能客服** - Coze AI 驱动的智能问答（悬浮窗 + 独立页面）
- ✅ **响应式设计** - 适配各种设备
- ✅ **简约企业风格** - 纯 CSS 实现

## 快速开始

### 安装依赖

```bash
cd company-website
yarn install
```

### 启动开发服务器

```bash
yarn start
```

网站将在 http://localhost:3000 打开

### 构建生产版本

```bash
yarn build
```

生成的静态文件在 `build` 目录

### 预览生产版本

```bash
yarn serve
```

## 项目结构

```
company-website/
├── src/
│   ├── pages/          # 页面组件
│   │   ├── index.tsx   # 首页
│   │   ├── services.tsx # 服务项目
│   │   ├── about.tsx   # 关于我们
│   │   └── contact.tsx # 联系方式
│   └── css/
│       └── custom.css  # 全局样式
├── products/           # 产品文档（Markdown）
├── blog/              # 博客文章（Markdown）
├── docs/              # 项目文档
├── static/            # 静态资源
└── docusaurus.config.ts # 配置文件
```

## 内容管理

### 添加产品

在 `products/` 目录下创建 Markdown 文件：

```markdown
---
sidebar_position: 5
---

# 产品名称

产品描述...
```

### 添加博客文章

在 `blog/` 目录下创建 Markdown 文件：

```markdown
---
slug: article-slug
title: 文章标题
tags: [标签1, 标签2]
---

文章摘要...

{/* truncate */}

文章正文...
```

## 自定义配置

### 修改网站信息

编辑 `docusaurus.config.ts`：

```typescript
title: '你的企业名称',
tagline: '你的企业标语',
url: 'https://your-domain.com',
```

### 修改主题颜色

编辑 `src/css/custom.css`：

```css
:root {
  --ifm-color-primary: #2563eb;  /* 修改为你的品牌色 */
}
```

## 联系表单配置

联系表单使用 [Server酱](https://sct.ftqq.com/) 推送消息到微信。

配置说明详见：`docs/Server酱配置说明.md`

## AI 智能客服配置

AI 聊天功能使用 [Coze](https://www.coze.cn/) 平台。

**功能特性：**
- 右侧悬浮聊天按钮（可配置位置）
- 独立对话页面 `/ai-chat`
- 基于企业知识库的智能问答

**配置说明：**
- 详细配置：`docs/AI聊天功能配置说明.md`
- 位置调整：编辑 `src/theme/Root.tsx`
- 颜色主题：修改 `primaryColor` 属性
- API 配置：需要在 Vercel 设置 `COZE_API_KEY` 环境变量

**快速调整位置：**
```typescript
// 编辑 src/theme/Root.tsx
<ChatWidget
  position={{
    right: '20px',  // 距离右边
    top: '50%',     // 垂直居中
  }}
/>
```

## 部署

### Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动检测并部署

### Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 导入项目
3. 构建命令: `yarn build`
4. 发布目录: `build`

### 其他平台

构建后将 `build` 目录部署到任何静态托管服务。

## 技术栈

- Docusaurus 3
- React 18
- TypeScript
- 纯 CSS（响应式）

## 更多文档

- [使用说明](docs/使用说明.md)
- [Server酱配置说明](docs/Server酱配置说明.md)
- [AI聊天功能配置说明](docs/AI聊天功能配置说明.md)

## 许可证

MIT
