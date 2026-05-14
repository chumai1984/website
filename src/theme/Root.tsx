import React from 'react';
import ChatWidget from '@site/src/components/ChatWidget';

// 全局根组件，用于添加全局功能（如聊天组件）
export default function Root({ children }) {
  return (
    <>
      {children}
      {/* AI 聊天组件 - 右侧中间悬浮 */}
      <ChatWidget
        botId="7639736890660831266"
        position={{
          right: '20px',
          top: '50%', // 右侧中间位置
        }}
        primaryColor="#2563eb" // 使用网站主题色
      />
    </>
  );
}
