# Server 酱表单推送配置说明

## 当前配置

网站联系表单已集成 **Server 酱（ServerChan）**，用户提交的留言会直接推送到你的微信。

### 当前 SendKey
```
SCT349611T3fbmtGHVOkDoHKD8PLYIIdsu
```

### 实现方式
使用 **Image 对象发送 GET 请求**，这是一个经典的跨域解决方案：
- ✅ 无需后端服务器
- ✅ 绕过 CORS 限制
- ✅ 兼容性好
- ⚠️ 无法读取响应结果（但消息会成功发送）

## 工作原理

1. 用户在网站填写留言表单
2. 点击"提交留言"按钮
3. 前端使用 Image 对象发送 GET 请求到 Server 酱
4. Server 酱将消息推送到你的微信
5. 前端显示"提交成功"（5秒后自动消失）
6. 你会收到包含以下信息的微信通知：
   - 用户姓名
   - 用户邮箱
   - 用户电话
   - 留言内容
   - 提交时间

## 推送消息格式

微信会收到如下格式的消息：

```
标题：网站留言 - [用户姓名]

内容：
## 新的网站留言

**姓名：** 张三
**邮箱：** zhangsan@example.com
**电话：** 13800138000

---

### 留言内容：
我对贵公司的产品很感兴趣，希望了解更多详情。

---
*提交时间：2024/3/10 14:30:25*
```

## Server 酱管理

### 查看推送记录
访问：https://sct.ftqq.com/sendkey

### 更换 SendKey

如果需要更换 SendKey：

1. 登录 Server 酱官网：https://sct.ftqq.com
2. 进入"SendKey"页面
3. 点击"重置 SendKey"或创建新的
4. 复制新的 SendKey
5. 修改 `src/pages/contact.tsx` 文件中的 `SENDKEY` 常量：

```typescript
const SENDKEY = '你的新SendKey';
```

### 推送限制

Server 酱免费版限制：
- 每天最多推送 **5 条消息**
- 超过限制后当天无法继续推送

如需更多推送次数，可以：
1. 升级到付费版（每月 ¥9.9 起）
2. 使用多个 SendKey 轮换
3. 添加前端限流（防止恶意提交）

## 添加防刷机制（推荐）

为了防止恶意提交消耗推送次数，建议添加以下保护：

### 1. 添加本地存储限制

在 `src/pages/contact.tsx` 中添加：

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  // 检查最近提交时间
  const lastSubmitTime = localStorage.getItem('lastSubmitTime');
  const now = Date.now();
  
  if (lastSubmitTime && now - parseInt(lastSubmitTime) < 60000) {
    alert('提交过于频繁，请稍后再试');
    return;
  }
  
  // ... 原有提交逻辑
  
  // 记录提交时间
  localStorage.setItem('lastSubmitTime', now.toString());
};
```

### 2. 添加 Google reCAPTCHA

1. 注册 reCAPTCHA：https://www.google.com/recaptcha/admin
2. 获取 Site Key 和 Secret Key
3. 在表单中添加验证组件

### 3. 使用 Cloudflare Turnstile（推荐）

免费且无需 Google 账号：
1. 注册：https://dash.cloudflare.com/
2. 添加 Turnstile 验证
3. 比 reCAPTCHA 更友好

## 升级方案

### 方案1: 使用环境变量（需要后端）

创建 API 路由 `/api/contact.ts`：

```typescript
export default async function handler(req, res) {
  const SENDKEY = process.env.SERVER_CHAN_SENDKEY;
  
  // 验证请求
  // 调用 Server 酱
  // 返回结果
}
```

### 方案2: 使用 Vercel Edge Functions

```typescript
// api/contact.ts
export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  const SENDKEY = process.env.SERVER_CHAN_SENDKEY;
  // ... 处理逻辑
}
```

### 方案3: 切换到其他推送服务

如果 Server 酱不够用，可以考虑：
- **企业微信机器人**（免费，无限制）
- **钉钉机器人**（免费，无限制）
- **飞书机器人**（免费，无限制）
- **Bark**（iOS 推送）
- **PushPlus**（类似 Server 酱）

## 测试推送

可以使用以下命令测试 Server 酱是否正常工作：

```bash
curl -X POST "https://sctapi.ftqq.com/SCT349611T3fbmtGHVOkDoHKD8PLYIIdsu.send" \
  -d "title=测试消息" \
  -d "desp=这是一条测试消息"
```

或者在浏览器中访问：
```
https://sctapi.ftqq.com/SCT349611T3fbmtGHVOkDoHKD8PLYIIdsu.send?title=测试&desp=测试内容
```

## 常见问题

### Q: 为什么没有收到微信推送？
A: 检查以下几点：
1. SendKey 是否正确
2. 是否已关注 Server 酱公众号
3. 是否超过每日推送限制（5条）
4. 检查浏览器控制台是否有错误

### Q: 如何查看推送历史？
A: 登录 https://sct.ftqq.com 查看推送记录

### Q: 可以推送到多个微信吗？
A: 可以，在 Server 酱后台添加多个接收人

### Q: 推送延迟多久？
A: 通常在 1-3 秒内收到推送

## 安全建议

1. **定期更换 SendKey**（建议每月一次）
2. **添加前端限流**（防止恶意提交）
3. **监控推送次数**（避免超限）
4. **考虑使用后端代理**（隐藏 SendKey）
5. **添加验证码**（防止机器人）

## 当前实现的功能

✅ 表单验证（必填字段）
✅ 实时状态反馈
✅ 成功/失败提示
✅ 自动清空表单
✅ 防止重复提交
✅ Markdown 格式化消息
✅ 中国时区时间戳

## 下一步优化建议

1. 添加验证码（reCAPTCHA 或 Turnstile）
2. 添加本地存储限流
3. 将 SendKey 移到环境变量
4. 添加推送失败重试机制
5. 记录提交日志到数据库
