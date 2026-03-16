import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'My Projects Hub',
  tagline: 'Technical Documentation & Project Management for Micro SaaS Apps',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-site.vercel.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'your-github-username', // Usually your GitHub org/user name.
  projectName: 'content-management', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    require.resolve('docusaurus-lunr-search'),
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'project-alpha',
        path: 'project-alpha',
        routeBasePath: 'project-alpha',
        sidebarPath: './sidebars.ts',
        editUrl: 'https://github.com/your-github-username/content-management/edit/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'project-beta',
        path: 'project-beta',
        routeBasePath: 'project-beta',
        sidebarPath: './sidebars.ts',
        editUrl: 'https://github.com/your-github-username/content-management/edit/main/',
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          editUrl:
            'https://github.com/your-github-username/content-management/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'My Projects Hub',
      logo: {
        alt: 'Projects Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Resources',
        },
        {
          type: 'dropdown',
          label: 'Projects',
          position: 'left',
          items: [
            {
              type: 'doc',
              docId: 'overview',
              docsPluginId: 'project-alpha',
              label: 'Project Alpha',
            },
            {
              type: 'doc',
              docId: 'overview',
              docsPluginId: 'project-beta',
              label: 'Project Beta',
            },
          ],
        },
        {
          href: 'https://github.com/your-github-username/content-management',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/intro',
            },
            {
              label: 'Resources',
              to: '/docs/resources/github-projects-guide',
            },
          ],
        },
        {
          title: 'Projects',
          items: [
            {
              label: 'All Projects',
              to: '/',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/your-github-username/content-management',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} My Projects. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'javascript', 'python', 'yaml', 'docker'],
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
