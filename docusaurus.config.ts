import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// 此文件在 Node.js 环境中运行 - 不要在这里使用客户端代码（浏览器 API、JSX 等）

const config: Config = {
  title: '企业展示网站',
  tagline: '专业的企业服务与产品解决方案',
  favicon: 'img/favicon.ico',

  // 未来特性标志，参见 https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // 提高与即将推出的 Docusaurus v4 的兼容性
  },

  // 在此设置网站的生产环境 URL
  url: 'https://your-company-site.com',
  // 设置网站的 /<baseUrl>/ 路径名
  // 对于 GitHub pages 部署，通常是 '/<projectName>/'
  baseUrl: '/',

  // GitHub pages 部署配置
  // 如果不使用 GitHub pages，可以不配置这些
  organizationName: 'your-company', // 通常是你的 GitHub 组织/用户名
  projectName: 'company-website', // 通常是你的仓库名

  onBrokenLinks: 'throw',

  // 国际化配置
  // 即使不使用多语言，也可以用此字段设置有用的元数据，如 html lang
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'products',
          routeBasePath: 'products',
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
          blogTitle: '博客',
          blogDescription: '企业博客与新闻',
          postsPerPage: 6,
          blogSidebarTitle: '最新文章',
          blogSidebarCount: 10,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // 替换为你的项目社交卡片图片
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '企业名称',
      logo: {
        alt: '企业Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/', label: '首页', position: 'left', exact: true},
        {to: '/services', label: '服务项目', position: 'left'},
        {to: '/products', label: '产品中心', position: 'left'},
        {to: '/blog', label: '博客', position: 'left'},
        {to: '/about', label: '关于我们', position: 'left'},
        {to: '/contact', label: '联系方式', position: 'left'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '快速链接',
          items: [
            {label: '首页', to: '/'},
            {label: '服务项目', to: '/services'},
            {label: '产品中心', to: '/products'},
          ],
        },
        {
          title: '资源',
          items: [
            {label: '博客', to: '/blog'},
            {label: '关于我们', to: '/about'},
            {label: '联系方式', to: '/contact'},
          ],
        },
        {
          title: '联系我们',
          items: [
            {label: '电话: 400-xxx-xxxx', href: 'tel:400xxxxxxx'},
            {label: '邮箱: info@company.com', href: 'mailto:info@company.com'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 企业名称. 保留所有权利.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
