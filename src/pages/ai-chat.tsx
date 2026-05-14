import React, { useState, useRef, useEffect } from 'react';
import Layout from '@theme/Layout';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIChat(): JSX.Element {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: '你好！我是智能客服助手，有什么可以帮助你的吗？',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const botId = '7639736890660831266';

  // 自动滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 调用 Coze API
  const sendMessageToCoze = async (userMessage: string): Promise<string> => {
    try {
      const response = await fetch('/api/coze-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bot_id: botId,
          user_message: userMessage,
          conversation_id: 'web-' + Date.now(),
        }),
      });

      if (!response.ok) {
        throw new Error('API 调用失败');
      }

      const data = await response.json();
      return data.reply || '抱歉，我暂时无法回答这个问题。';
    } catch (error) {
      console.error('Coze API 错误:', error);
      return '抱歉，服务暂时不可用，请稍后再试或直接联系客服：400-xxx-xxxx';
    }
  };

  // 发送消息
  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const reply = await sendMessageToCoze(userMessage.content);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('发送消息失败:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 按 Enter 发送
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 快捷问题
  const quickQuestions = [
    '你们有哪些产品？',
    '价格是多少？',
    '可以试用吗？',
    '如何购买？',
    '提供什么服务？',
    '联系方式是什么？',
  ];

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <Layout 
      title="AI 智能客服" 
      description="与我们的 AI 助手对话"
      noFooter={true}
    >
      <div style={{ 
        minHeight: 'calc(100vh - 60px)', 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem 1rem',
      }}>
        <div style={{ 
          maxWidth: '1000px', 
          margin: '0 auto',
        }}>
          {/* 头部 */}
          <div style={{
            textAlign: 'center',
            color: 'white',
            marginBottom: '2rem',
          }}>
            <h1 style={{ 
              fontSize: '2.5rem', 
              marginBottom: '0.5rem',
              fontWeight: 'bold',
            }}>
              AI 智能客服
            </h1>
            <p style={{ 
              fontSize: '1.1rem', 
              opacity: 0.9,
            }}>
              有任何问题都可以问我，我会尽力帮助你
            </p>
          </div>

          {/* 聊天容器 */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: '70vh',
            minHeight: '500px',
          }}>
            {/* 消息列表 */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '2rem',
              background: '#f9fafb',
            }}>
              {messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    marginBottom: '1.5rem',
                    display: 'flex',
                    justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div style={{ maxWidth: '70%' }}>
                    <div
                      style={{
                        padding: '12px 16px',
                        borderRadius: '12px',
                        background: message.role === 'user' ? '#2563eb' : 'white',
                        color: message.role === 'user' ? 'white' : '#1f2937',
                        boxShadow: message.role === 'assistant' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                        lineHeight: '1.6',
                        whiteSpace: 'pre-wrap',
                        wordWrap: 'break-word',
                      }}
                    >
                      {message.content}
                    </div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: '#9ca3af',
                        marginTop: '0.5rem',
                        textAlign: message.role === 'user' ? 'right' : 'left',
                      }}
                    >
                      {message.timestamp.toLocaleTimeString('zh-CN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1.5rem' }}>
                  <div style={{
                    padding: '12px 16px',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        background: '#9ca3af',
                        borderRadius: '50%',
                        animation: 'bounce 1.4s infinite ease-in-out both',
                        animationDelay: '-0.32s',
                      }}></span>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        background: '#9ca3af',
                        borderRadius: '50%',
                        animation: 'bounce 1.4s infinite ease-in-out both',
                        animationDelay: '-0.16s',
                      }}></span>
                      <span style={{
                        width: '8px',
                        height: '8px',
                        background: '#9ca3af',
                        borderRadius: '50%',
                        animation: 'bounce 1.4s infinite ease-in-out both',
                      }}></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* 快捷问题 */}
            {messages.length === 1 && (
              <div style={{
                padding: '1rem 2rem',
                background: 'white',
                borderTop: '1px solid #e5e7eb',
              }}>
                <div style={{ 
                  fontSize: '0.875rem', 
                  color: '#6b7280', 
                  marginBottom: '0.75rem',
                  fontWeight: 600,
                }}>
                  💡 快捷问题：
                </div>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                }}>
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickQuestion(question)}
                      style={{
                        padding: '0.5rem 1rem',
                        background: '#eff6ff',
                        color: '#2563eb',
                        border: '1px solid #dbeafe',
                        borderRadius: '20px',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#dbeafe';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#eff6ff';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 输入区域 */}
            <div style={{
              padding: '1.5rem 2rem',
              background: 'white',
              borderTop: '1px solid #e5e7eb',
            }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入你的问题..."
                  disabled={isLoading}
                  rows={1}
                  style={{
                    flex: 1,
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    resize: 'none',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#2563eb'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  style={{
                    padding: '12px 32px',
                    background: '#2563eb',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: inputValue.trim() && !isLoading ? 'pointer' : 'not-allowed',
                    opacity: inputValue.trim() && !isLoading ? 1 : 0.5,
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (inputValue.trim() && !isLoading) {
                      e.currentTarget.style.background = '#1d4ed8';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#2563eb';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  发送
                </button>
              </div>
              <div style={{
                marginTop: '0.75rem',
                fontSize: '0.75rem',
                color: '#9ca3af',
                textAlign: 'center',
              }}>
                按 Enter 发送，Shift + Enter 换行
              </div>
            </div>
          </div>

          {/* 底部提示 */}
          <div style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            color: 'white',
            opacity: 0.8,
            fontSize: '0.875rem',
          }}>
            如需人工客服，请拨打：<a href="tel:400xxxxxxx" style={{ color: 'white', fontWeight: 'bold' }}>400-xxx-xxxx</a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </Layout>
  );
}
