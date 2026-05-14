import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

const products = [
  {
    title: '产品 A - 企业管理系统',
    description: '一款功能强大的企业管理系统，帮助企业实现数字化转型',
    icon: '💼',
    link: '/products/product-a',
  },
  {
    title: '产品 B - 智能数据分析平台',
    description: '基于 AI 的智能数据分析平台，让数据驱动业务决策',
    icon: '📊',
    link: '/products/product-b',
  },
  {
    title: '产品 C - 客户关系管理系统',
    description: '专业的 CRM 系统，提升客户满意度和销售业绩',
    icon: '🤝',
    link: '/products/product-c',
  },
];

export default function ProductsIndex(): JSX.Element {
  return (
    <Layout title="产品中心" description="我们的产品">
      <div className="container" style={{padding: '4rem 1rem'}}>
        <h1 className="section-title">产品中心</h1>
        <p className="hero-subtitle">
          我们提供多种创新产品，满足不同企业的需求
        </p>

        <div className="features-grid" style={{marginTop: '3rem'}}>
          {products.map((product, index) => (
            <Link
              key={index}
              to={product.link}
              className="feature-card"
              style={{textDecoration: 'none', color: 'inherit'}}>
              <div className="feature-icon">{product.icon}</div>
              <h3 className="feature-title">{product.title}</h3>
              <p className="feature-description">{product.description}</p>
              <div style={{marginTop: '1rem', color: 'var(--ifm-color-primary)', fontWeight: 600}}>
                了解更多 →
              </div>
            </Link>
          ))}
        </div>

        <div className="contact-box" style={{marginTop: '4rem'}}>
          <h2 className="section-title">产品特点</h2>
          <div className="value-grid" style={{marginTop: '2rem'}}>
            <div className="value-card">
              <h3 className="feature-title">高性能</h3>
              <p className="feature-description">
                采用先进技术，确保系统高效稳定运行
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">易用性</h3>
              <p className="feature-description">
                简洁直观的用户界面，降低学习成本
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">可扩展</h3>
              <p className="feature-description">
                灵活的架构设计，支持业务快速扩展
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">安全可靠</h3>
              <p className="feature-description">
                多重安全保障，保护企业数据安全
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
