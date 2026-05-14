import React from 'react';
import Layout from '@theme/Layout';
import ChatWidget from '@site/src/components/ChatWidget';

export default function TestChat() {
  return (
    <Layout title="测试聊天组件" description="测试页面">
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>测试聊天组件</h1>
        <p>如果你能看到右侧的聊天按钮，说明组件工作正常。</p>
        <p>如果看不到，请检查浏览器控制台的错误信息。</p>
      </div>
      
      {/* 直接在页面中添加聊天组件测试 */}
      <ChatWidget
        botId="7639736890660831266"
        position={{
          right: '20px',
          top: '50%',
        }}
        primaryColor="#2563eb"
      />
    </Layout>
  );
}
