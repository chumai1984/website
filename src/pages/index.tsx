import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): JSX.Element {
  return (
    <Layout
      title="首页"
      description="专业的企业服务与产品解决方案">
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">欢迎来到我们的企业</h1>
          <p className="hero-subtitle">
            提供专业的企业服务与创新产品解决方案，助力您的业务发展
          </p>
          <div className="hero-buttons">
            <Link className="btn-primary" to="/services">
              了解服务
            </Link>
            <Link className="btn-secondary" to="/products">
              查看产品
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">我们的优势</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3 className="feature-title">专业服务</h3>
              <p className="feature-description">
                多年行业经验，为客户提供专业可靠的服务方案
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3 className="feature-title">创新产品</h3>
              <p className="feature-description">
                持续创新研发，打造行业领先的产品解决方案
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3 className="feature-title">客户至上</h3>
              <p className="feature-description">
                以客户需求为导向，提供贴心周到的售后服务
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2 className="section-title">准备开始了吗？</h2>
          <p className="hero-subtitle">
            联系我们，获取专业的咨询服务
          </p>
          <Link className="btn-primary" to="/about">
            联系我们
          </Link>
        </div>
      </section>
    </Layout>
  );
}
