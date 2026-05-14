# AI 聊天功能快速测试指南

## 🚀 快速开始

### 1. 启动开发服务器

```bash
cd company-website
yarn start
```

### 2. 查看效果

打开浏览器访问 `http://localhost:3000`

你会看到：
- ✅ 右侧中间位置有一个蓝色的聊天按钮
- ✅ 点击按钮会弹出聊天窗口
- ✅ 访问 `/ai-chat` 可以看到完整对话页面

---

## ⚠️ 本地开发注意事项

**重要：** 本地开发时，AI 功能**不会真正工作**，因为：
- Coze API 调用需要后端代理（`/api/coze-chat`）
- 这个 API 只在 Vercel 部署后才可用
- 本地会显示错误提示："服务暂时不可用"

**这是正常的！** 不影响 UI 测试。

---

## 🎨 本地可以测试的内容

### 1. UI 和样式
- ✅ 聊天按钮的位置和样式
- ✅ 聊天窗口的打开/关闭动画
- ✅ 消息气泡的样式
- ✅ 输入框的交互
- ✅ 响应式布局（手机端）

### 2. 调整位置

编辑 `src/theme/Root.tsx`：

```typescript
<ChatWidget
  botId="7639736890660831266"
  position={{
    right: '20px',   // 改这里：距离右边
    top: '50%',      // 改这里：距离顶部
  }}
  primaryColor="#2563eb"  // 改这里：主题颜色
/>
```

**保存后自动刷新，立即看到效果！**

### 3. 位置示例

试试这些配置：

```typescript
// 右下角
position={{ right: '20px', bottom: '20px' }}

// 右上角
position={{ right: '20px', top: '100px' }}

// 左侧中间
position={{ left: '20px', top: '50%' }}

// 右侧偏上
position={{ right: '20px', top: '30%' }}

// 右侧偏下
position={{ right: '20px', top: '70%' }}
```

### 4. 颜色示例

```typescript
primaryColor="#2563eb"  // 蓝色（默认）
primaryColor="#10b981"  // 绿色
primaryColor="#f59e0b"  // 橙色
primaryColor="#ef4444"  // 红色
primaryColor="#8b5cf6"  // 紫色
```

---

## 🌐 部署到 Vercel 测试真实功能

### 步骤1：推送代码到 GitHub

```bash
git add .
git commit -m "添加 AI 聊天功能"
git push
```

### 步骤2：部署到 Vercel

1. 访问 [Vercel](https://vercel.com/)
2. 导入你的 GitHub 仓库
3. Vercel 会自动检测 Docusaurus 并部署

### 步骤3：配置环境变量

在 Vercel 项目设置中：
1. 进入 Settings → Environment Variables
2. 添加：
   - Name: `COZE_API_KEY`
   - Value: 你的 Coze API Key（从 Coze 平台获取）
3. 保存并重新部署

### 步骤4：测试真实功能

部署完成后：
1. 访问你的 Vercel 网站
2. 点击聊天按钮
3. 发送消息："你们有哪些产品？"
4. 应该会收到 AI 回复！

---

## 🧪 测试问题示例

部署后可以测试这些问题：

**基础问题：**
- 你好
- 你是谁？
- 你能做什么？

**产品问题：**
- 你们有哪些产品？
- 企业管理系统多少钱？
- 可以免费试用吗？
- 支持多少用户？

**技术问题：**
- 数据安全吗？
- 支持移动端吗？
- 可以和钉钉集成吗？
- 系统稳定性如何？

**购买问题：**
- 如何购买？
- 支持什么付款方式？
- 可以退款吗？
- 有优惠活动吗？

**服务问题：**
- 提供哪些服务？
- 咨询服务怎么收费？
- 提供培训吗？
- 售后服务如何？

**联系问题：**
- 联系方式是什么？
- 公司在哪里？
- 工作时间是什么？

---

## 🐛 常见问题排查

### 问题1：本地看不到聊天按钮

**检查：**
1. 确认 `src/theme/Root.tsx` 文件存在
2. 确认 `src/components/ChatWidget/` 目录存在
3. 重启开发服务器：`Ctrl+C` 然后 `yarn start`

### 问题2：点击按钮没反应

**检查：**
1. 打开浏览器控制台（F12）查看错误
2. 确认没有 JavaScript 错误
3. 尝试刷新页面

### 问题3：样式不对

**检查：**
1. 确认 `styles.module.css` 文件存在
2. 清除浏览器缓存
3. 重启开发服务器

### 问题4：部署后仍然不工作

**检查：**
1. Vercel 环境变量是否配置
2. 查看 Vercel 函数日志
3. 确认 Coze API Key 有效
4. 确认 Bot ID 正确

---

## 📱 移动端测试

### 方法1：浏览器模拟

1. 打开浏览器开发者工具（F12）
2. 点击设备模拟按钮
3. 选择手机设备（如 iPhone 12）
4. 查看聊天按钮位置和样式

### 方法2：真机测试

1. 确保手机和电脑在同一网络
2. 查看电脑 IP 地址
3. 手机浏览器访问：`http://你的IP:3000`
4. 测试聊天功能

**移动端特性：**
- 聊天按钮自动移到右下角
- 聊天窗口全屏显示
- 输入框自动适配键盘

---

## 🎯 优化建议

### 1. 调整按钮大小

编辑 `src/components/ChatWidget/styles.module.css`：

```css
.floatingButton {
  width: 56px;   /* 改为 64px 更大 */
  height: 56px;  /* 改为 64px 更大 */
}
```

### 2. 调整聊天窗口大小

```css
.chatWindow {
  width: 380px;   /* 改为 400px 更宽 */
  height: 600px;  /* 改为 650px 更高 */
}
```

### 3. 修改欢迎消息

编辑 `src/components/ChatWidget/index.tsx`：

```typescript
const [messages, setMessages] = useState<Message[]>([
  {
    id: '1',
    role: 'assistant',
    content: '你好！我是智能客服助手，有什么可以帮助你的吗？',
    timestamp: new Date(),
  },
]);
```

改为：

```typescript
content: '👋 你好！我是 XX 公司的智能助手，很高兴为您服务！',
```

---

## ✅ 测试清单

部署前检查：
- [ ] 聊天按钮位置合适
- [ ] 聊天按钮颜色符合品牌
- [ ] 聊天窗口大小合适
- [ ] 欢迎消息已自定义
- [ ] 移动端显示正常
- [ ] 独立页面 `/ai-chat` 正常

部署后检查：
- [ ] Vercel 环境变量已配置
- [ ] 聊天按钮可以点击
- [ ] 可以发送消息
- [ ] 可以收到 AI 回复
- [ ] 回复内容准确
- [ ] 响应速度可接受

---

## 📞 需要帮助？

如果遇到问题：
1. 查看 `docs/AI聊天功能配置说明.md`
2. 检查浏览器控制台错误
3. 查看 Vercel 函数日志
4. 参考 Coze 官方文档

---

**祝测试顺利！🎉**
