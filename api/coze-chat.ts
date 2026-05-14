// Vercel Serverless Function - Coze API 代理
// 用于隐藏 Coze API Key，避免在前端暴露

export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  // 只允许 POST 请求
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { bot_id, user_message, conversation_id } = await request.json();

    // Coze API 配置
    // 注意：需要在 Vercel 环境变量中配置 COZE_API_KEY
    const COZE_API_KEY = process.env.COZE_API_KEY || 'YOUR_COZE_API_KEY';
    const COZE_API_URL = 'https://api.coze.cn/v1/conversation/create';

    // 调用 Coze API
    const response = await fetch(COZE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${COZE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        bot_id: bot_id,
        user_id: conversation_id,
        stream: false,
        auto_save_history: true,
        additional_messages: [
          {
            role: 'user',
            content: user_message,
            content_type: 'text',
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Coze API 错误:', errorText);
      throw new Error('Coze API 调用失败');
    }

    const data = await response.json();

    // 提取回复内容
    let reply = '抱歉，我暂时无法回答这个问题。';
    
    if (data.data && data.data.messages && data.data.messages.length > 0) {
      // 找到最后一条 assistant 消息
      const assistantMessages = data.data.messages.filter(
        (msg: any) => msg.role === 'assistant' && msg.type === 'answer'
      );
      
      if (assistantMessages.length > 0) {
        reply = assistantMessages[assistantMessages.length - 1].content;
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        reply: reply,
        conversation_id: data.data?.conversation_id || conversation_id,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        reply: '抱歉，服务暂时不可用，请稍后再试或直接联系客服：400-xxx-xxxx',
        error: error instanceof Error ? error.message : '未知错误',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
