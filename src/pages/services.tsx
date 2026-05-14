import React from 'react';
import Layout from '@theme/Layout';

const services = [
  {
    title: '咨询服务',
    description: '提供专业的企业咨询服务，帮助企业优化业务流程，提升运营效率',
    icon: '📊',
  },
  {
    title: '技术支持',
    description: '7x24小时技术支持服务，确保您的业务系统稳定运行',
    icon: '🔧',
  },
  {
    title: '定制开发',
    description: '根据客户需求提供定制化软件开发服务，满足特定业务场景',
    icon: '💻',
  },
  {
    title: '培训服务',
    description: '提供专业的产品培训和技术培训，帮助团队快速上手',
    icon: '📚',
  },
  {
    title: '系统集成',
    description: '整合多个系统和平台，实现数据互通和业务协同',
    icon: '🔗',
  },
  {
    title: '运维服务',
    description: '提供全方位的系统运维服务，保障业务连续性',
    icon: '⚙️',
  },
];

export default function Services(): JSX.Element {
  return (
    <Layout title="服务项目" description="我们提供的专业服务">
      <div className="container" style={{padding: '4rem 1rem', maxWidth: '1200px'}}>
        <h1 className="section-title">服务项目</h1>
        <p className="hero-subtitle">
          我们提供全方位的企业服务解决方案，助力您的业务发展
        </p>

        <div className="services-grid" style={{marginTop: '3rem'}}>
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="feature-icon">{service.icon}</div>
              <h3 className="feature-title">{service.title}</h3>
              <p className="feature-description">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="contact-box" style={{marginTop: '4rem'}}>
          <h2 className="section-title">需要定制服务？</h2>
          <p className="hero-subtitle">
            联系我们的专业团队，为您量身定制解决方案
          </p>
          <a
            href="mailto:info@company.com"
            className="btn-primary"
            style={{marginTop: '1rem'}}>
            立即咨询
          </a>
        </div>
      </div>
    </Layout>
  );
}
