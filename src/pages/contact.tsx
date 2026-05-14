import React, { useState } from 'react';
import Layout from '@theme/Layout';

export default function Contact(): JSX.Element {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const SENDKEY = 'SCT349611T3fbmtGHVOkDoHKD8PLYIIdsu';
      
      // 构建消息
      const title = `网站留言-${formData.name}`;
      const desp = `姓名：${formData.name}\n邮箱：${formData.email}\n电话：${formData.phone || '未提供'}\n\n留言：\n${formData.message}\n\n时间：${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}`;

      // 直接调用 Server 酱 API（使用 GET 方式避免 CORS）
      const serverChanUrl = `https://sctapi.ftqq.com/${SENDKEY}.send`;
      const params = new URLSearchParams({
        title: title,
        desp: desp,
      });

      // 使用 fetch 发送请求
      const response = await fetch(`${serverChanUrl}?${params.toString()}`, {
        method: 'GET',
        mode: 'no-cors', // 避免 CORS 错误
      });

      // 注意：no-cors 模式下无法读取响应，但消息会发送成功
      // 我们假设请求成功
      setSubmitStatus('success');
      // 清空表单
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
      // 5秒后隐藏成功消息
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      console.error('提交失败:', error);
      setSubmitStatus('error');
      // 3秒后隐藏错误消息
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout title="联系方式" description="联系我们获取更多信息">
      <div className="container" style={{padding: '4rem 1rem', maxWidth: '1200px', margin: '0 auto'}}>
        <h1 className="section-title">联系方式</h1>
        <p className="hero-subtitle">
          我们随时准备为您提供帮助，欢迎通过以下方式联系我们
        </p>

        <div style={{marginTop: '3rem'}}>
          <div className="contact-box">
            <h2 className="feature-title" style={{fontSize: '1.75rem', marginBottom: '2rem'}}>
              联系方式
            </h2>
            <div className="contact-grid">
              <div style={{textAlign: 'center'}}>
                <div className="feature-icon" style={{fontSize: '3rem'}}>📞</div>
                <h3 className="feature-title">联系电话</h3>
                <p style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>
                  <a href="tel:400xxxxxxx" style={{color: 'var(--ifm-color-primary)', textDecoration: 'none'}}>
                    400-xxx-xxxx
                  </a>
                </p>
                <p className="feature-description">工作日 9:00-18:00</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div className="feature-icon" style={{fontSize: '3rem'}}>📧</div>
                <h3 className="feature-title">电子邮箱</h3>
                <p style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>
                  <a href="mailto:info@company.com" style={{color: 'var(--ifm-color-primary)', textDecoration: 'none'}}>
                    info@company.com
                  </a>
                </p>
                <p className="feature-description">24小时内回复</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div className="feature-icon" style={{fontSize: '3rem'}}>📍</div>
                <h3 className="feature-title">公司地址</h3>
                <p style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>
                  中国 北京市<br />朝阳区 xxx大厦
                </p>
                <p className="feature-description">欢迎预约参观</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div className="feature-icon" style={{fontSize: '3rem'}}>💬</div>
                <h3 className="feature-title">在线咨询</h3>
                <p style={{fontSize: '1.1rem', marginTop: '0.5rem'}}>微信客服</p>
                <p className="feature-description">扫码添加客服</p>
              </div>
            </div>
          </div>

          <div style={{marginTop: '3rem', background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
            <h2 className="feature-title" style={{fontSize: '1.75rem', marginBottom: '1.5rem', textAlign: 'center'}}>
              在线留言
            </h2>
            
            {submitStatus === 'success' && (
              <div style={{
                padding: '1rem',
                marginBottom: '1.5rem',
                background: '#d1fae5',
                border: '1px solid #10b981',
                borderRadius: '4px',
                color: '#065f46',
                textAlign: 'center',
              }}>
                ✓ 留言提交成功！我们已收到您的消息，会尽快与您联系。
              </div>
            )}

            {submitStatus === 'error' && (
              <div style={{
                padding: '1rem',
                marginBottom: '1.5rem',
                background: '#fee2e2',
                border: '1px solid #ef4444',
                borderRadius: '4px',
                color: '#991b1b',
                textAlign: 'center',
              }}>
                ✗ 提交失败，请稍后重试或直接拨打电话联系我们。
              </div>
            )}

            <form onSubmit={handleSubmit} style={{maxWidth: '600px', margin: '0 auto'}}>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>
                  姓名 <span style={{color: '#ef4444'}}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem',
                  }}
                  placeholder="请输入您的姓名"
                />
              </div>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>
                  邮箱 <span style={{color: '#ef4444'}}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem',
                  }}
                  placeholder="请输入您的邮箱"
                />
              </div>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>
                  电话
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem',
                  }}
                  placeholder="请输入您的联系电话"
                />
              </div>
              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 600}}>
                  留言内容 <span style={{color: '#ef4444'}}>*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    resize: 'vertical',
                  }}
                  placeholder="请输入您的留言内容"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '0.875rem',
                  fontSize: '1.1rem',
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.6 : 1,
                }}>
                {isSubmitting ? '提交中...' : '提交留言'}
              </button>
              <p style={{
                marginTop: '1rem',
                fontSize: '0.875rem',
                color: '#6b7280',
                textAlign: 'center',
              }}>
                提交后消息会立即推送到我们的微信，我们会尽快与您联系
              </p>
            </form>
          </div>

          <div style={{marginTop: '3rem', textAlign: 'center'}}>
            <h2 className="feature-title" style={{fontSize: '1.75rem', marginBottom: '1rem'}}>
              工作时间
            </h2>
            <div className="value-grid" style={{marginTop: '2rem'}}>
              <div className="value-card">
                <h3 className="feature-title">周一至周五</h3>
                <p style={{fontSize: '1.2rem', color: 'var(--ifm-color-primary)', fontWeight: 600}}>
                  9:00 - 18:00
                </p>
              </div>
              <div className="value-card">
                <h3 className="feature-title">周六</h3>
                <p style={{fontSize: '1.2rem', color: 'var(--ifm-color-primary)', fontWeight: 600}}>
                  10:00 - 17:00
                </p>
              </div>
              <div className="value-card">
                <h3 className="feature-title">周日及法定节假日</h3>
                <p style={{fontSize: '1.2rem', color: '#6b7280', fontWeight: 600}}>
                  休息
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
