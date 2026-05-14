import React from 'react';
import Layout from '@theme/Layout';

export default function About(): JSX.Element {
  return (
    <Layout title="关于我们" description="了解我们的企业">
      <div className="container" style={{padding: '4rem 1rem', maxWidth: '900px'}}>
        <h1 className="section-title">关于我们</h1>

        <section style={{marginBottom: '3rem'}}>
          <h2 className="feature-title" style={{fontSize: '1.75rem', marginBottom: '1rem'}}>公司简介</h2>
          <p style={{fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1rem'}}>
            我们是一家专注于提供企业级解决方案的创新型公司。自成立以来，我们始终坚持以客户需求为导向，
            致力于为客户提供高质量的产品和服务。
          </p>
          <p style={{fontSize: '1.1rem', lineHeight: '1.8'}}>
            通过持续的技术创新和优质的服务，我们已经成为行业内值得信赖的合作伙伴，
            服务了众多知名企业，获得了客户的一致好评。
          </p>
        </section>

        <section style={{marginBottom: '3rem'}}>
          <h2 className="feature-title" style={{fontSize: '1.75rem', marginBottom: '1.5rem'}}>我们的价值观</h2>
          <div className="value-grid">
            <div className="value-card">
              <h3 className="feature-title">创新</h3>
              <p className="feature-description">
                持续创新，引领行业发展，为客户创造更大价值
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">专业</h3>
              <p className="feature-description">
                专业的团队，专业的服务，为客户提供最优解决方案
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">诚信</h3>
              <p className="feature-description">
                诚信为本，建立长期稳定的合作关系
              </p>
            </div>
            <div className="value-card">
              <h3 className="feature-title">共赢</h3>
              <p className="feature-description">
                与客户共同成长，实现互利共赢
              </p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
