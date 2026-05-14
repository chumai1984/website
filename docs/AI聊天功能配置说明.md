# AI 聊天功能配置说明

## 功能概述

网站已集成 Coze AI 智能客服功能，包括：
1. **右侧悬浮聊天按钮** - 在所有页面显示
2. **独立对话页面** - `/ai-chat` 完整对话体验

---

## 配置项说明

### 1. 调整聊天按钮位置

编辑文件：`src/theme/Root.tsx`

```typescript
<ChatWidget
  botId="7639736890660831266"
  position={{
    right: '20px',   // 距离右边的距离
    top: '50%',      // 距离顶部的距离（50% 表示垂直居中）
    // 其他可选位置：
    // bottom: '20px',  // 距离底部
    // left: '20px',    // 距离左边
  }}
  primaryColor="#2563eb" // 主题颜色
/>
```

**位置示例：**

```typescript
// 右下角
position={{ right: '20px', bottom: '20px' }}

// 右上角
position={{ right: '20px', top: '80px' }}

// 左侧中间
position={{ left: '20px', top: '50%' }}

// 右侧中间（当前配置）
position={{ right: '20px', top: '50%' }}
```

---

### 2. 修改主题颜色

在 `Root.tsx` 中修改 `primaryColor` 属性：

```typescript
primaryColor="#2563eb"  // 蓝色（当前）
primaryColor="#10b981"  // 绿色
primaryColor="#f59e0b"  // 橙色
primaryColor="#ef4444"  // 红色
```

---

### 3. 更换 Bot ID

如果需要更换 Coze Bot：

1. 在 Coze 平台创建新的 Bot
2. 获取新的 Bot ID
3. 修改两个文件：

**文件1：** `src/theme/Root.tsx`
```typescript
<ChatWidget
  botId="你的新Bot ID"
  ...
/>
```

**文件2：** `src/pages/ai-chat.tsx`
```typescript
const botId = '你的新Bot ID';
```

---

## Coze API 配置

### 本地开发

本地开发时，API 调用会失败（因为 `/api/coze-chat` 只在 Vercel 部署后可用）。

**临时解决方案：**
- 聊天功能会显示错误提示
- 或者使用模拟数据进行开发

### 生产环境部署

#### 步骤1：获取 Coze API Key

1. 登录 [Coze 平台](https://www.coze.cn/)
2. 进入个人中心 → API 密钥
3. 创建新的 API Key
4. 复制保存（只显示一次）

#### 步骤2：配置 Vercel 环境变量

1. 登录 Vercel 控制台
2. 选择你的项目
3. 进入 Settings → Environment Variables
4. 添加环境变量：
   - **Name:** `COZE_API_KEY`
   - **Value:** 你的 Coze API Key
   - **Environment:** Production, Preview, Development（全选）
5. 保存并重新部署

#### 步骤3：验证配置

部署完成后：
1. 访问网站
2. 点击右侧聊天按钮
3. 发送测试消息
4. 检查是否收到 AI 回复

---

## API 文件说明

### `api/coze-chat.ts`

这是 Vercel Serverless Function，作用：
- 隐藏 Coze API Key（不在前端暴露）
- 代理前端请求到 Coze API
- 处理响应格式

**API 端点：** `/api/coze-chat`

**请求格式：**
```json
{
  "bot_id": "7639736890660831266",
  "user_message": "用户的问题",
  "conversation_id": "会话ID"
}
```

**响应格式：**
```json
{
  "success": true,
  "reply": "AI的回复",
  "conversation_id": "会话ID"
}
```

---

## 组件文件说明

### `src/components/ChatWidget/`

悬浮聊天组件，包含：
- `index.tsx` - 组件逻辑
- `styles.module.css` - 样式文件

**主要功能：**
- 悬浮按钮（可点击展开/收起）
- 聊天窗口（消息列表、输入框）
- 消息发送和接收
- 加载动画
- 响应式设计

### `src/pages/ai-chat.tsx`

独立对话页面，功能：
- 完整页面聊天体验
- 快捷问题按钮
- 更大的对话空间
- 渐变背景设计

### `src/theme/Root.tsx`

全局根组件，用于：
- 在所有页面添加聊天组件
- 配置聊天组件参数

---

## 自定义样式

### 修改聊天窗口大小

编辑 `src/components/ChatWidget/styles.module.css`：

```css
.chatWindow {
  width: 380px;      /* 宽度 */
  height: 600px;     /* 高度 */
  /* 其他样式... */
}
```

### 修改悬浮按钮大小

```css
.floatingButton {
  width: 56px;       /* 宽度 */
  height: 56px;      /* 高度 */
  /* 其他样式... */
}
```

### 修改消息气泡样式

```css
.userMessage .messageText {
  background: #2563eb;  /* 用户消息背景色 */
  color: white;         /* 文字颜色 */
}

.assistantMessage .messageText {
  background: white;    /* AI 消息背景色 */
  color: #1f2937;       /* 文字颜色 */
}
```

---

## 常见问题

### Q1: 本地开发时聊天功能不工作？

A: 正常现象。Vercel Serverless Function 只在部署后可用。本地开发时会显示错误提示。

**解决方案：**
- 部署到 Vercel 测试
- 或者修改代码使用模拟数据

### Q2: 部署后仍然不工作？

A: 检查以下几点：
1. Vercel 环境变量是否配置正确
2. Coze API Key 是否有效
3. Bot ID 是否正确
4. 查看 Vercel 函数日志排查错误

### Q3: 如何隐藏聊天按钮？

A: 编辑 `src/theme/Root.tsx`，注释掉 `<ChatWidget />` 组件。

### Q4: 如何只在特定页面显示聊天按钮？

A: 修改 `src/theme/Root.tsx`：

```typescript
import { useLocation } from '@docusaurus/router';

export default function Root({ children }) {
  const location = useLocation();
  
  // 只在首页和产品页显示
  const showChat = ['/', '/products'].includes(location.pathname);
  
  return (
    <>
      {children}
      {showChat && <ChatWidget ... />}
    </>
  );
}
```

### Q5: 如何修改欢迎消息？

A: 修改两个文件中的初始消息：

**文件1：** `src/components/ChatWidget/index.tsx`
**文件2：** `src/pages/ai-chat.tsx`

```typescript
const [messages, setMessages] = useState<Message[]>([
  {
    id: '1',
    role: 'assistant',
    content: '你好！我是智能客服助手，有什么可以帮助你的吗？', // 修改这里
    timestamp: new Date(),
  },
]);
```

---

## 性能优化建议

1. **懒加载聊天组件**
   - 只在用户点击时加载聊天窗口
   - 减少初始加载时间

2. **缓存对话历史**
   - 使用 localStorage 保存对话
   - 刷新页面后恢复对话

3. **限制消息数量**
   - 只保留最近 50 条消息
   - 避免内存占用过大

4. **添加错误重试**
   - API 调用失败时自动重试
   - 提升用户体验

---

## 更新日志

### v1.0.0 (2024-05-14)
- ✅ 初始版本
- ✅ 右侧悬浮聊天按钮
- ✅ 独立对话页面
- ✅ Coze API 集成
- ✅ 响应式设计
- ✅ 可配置位置和颜色

---

## 技术支持

如有问题，请查看：
- [Coze 官方文档](https://www.coze.cn/docs)
- [Vercel 部署文档](https://vercel.com/docs)
- 或联系技术支持
