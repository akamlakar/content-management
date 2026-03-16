# My Projects Hub 🚀

Central documentation and project management hub for all your technical projects and Micro SaaS applications.

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-github-username/content-management)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/your-github-username/content-management)

## 📚 Overview

This project combines **Docusaurus** (static documentation) with **GitHub Projects** (task management) to create a comprehensive content management system for technical documentation and project tracking.

### Features

- ✅ **Multi-Project Documentation** - Separate docs for each project
- 🔍 **Full-Text Search** - Find anything quickly
- 🌙 **Dark Mode** - Easy on the eyes
- 📊 **Mermaid Diagrams** - Visualize architecture
- 📱 **Responsive Design** - Works on all devices
- 🚀 **Auto-Deploy** - Push to deploy
- 💯 **Free Hosting** - Vercel, Netlify, or GitHub Pages

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/your-github-username/content-management.git
cd content-management

# Install dependencies
npm install

# Start development server
npm start
```

The site will be available at [http://localhost:3000](http://localhost:3000)

## 📂 Project Structure

```
content-management/
├── docs/                    # Main documentation
│   ├── intro.md
│   └── resources/          # Guides and templates
├── project-alpha/          # Project 1 documentation
├── project-beta/           # Project 2 documentation
├── blog/                   # Updates and announcements
├── src/
│   ├── components/         # Custom React components
│   ├── css/               # Custom styles
│   └── pages/             # Custom pages
├── static/                # Static assets
├── docusaurus.config.ts   # Main configuration
├── sidebars.ts            # Sidebar configuration
└── package.json

Deployment Configs:
├── vercel.json            # Vercel configuration
├── netlify.toml           # Netlify configuration
└── .github/workflows/     # GitHub Actions
```

## 📝 Adding Content

### Create New Documentation

1. Add Markdown files to the appropriate folder:
   - General docs: `/docs/`
   - Project-specific: `/project-alpha/`, `/project-beta/`

2. Add frontmatter to your Markdown file:

```markdown
---
id: my-doc
title: My Document
sidebar_label: Short Label
sidebar_position: 1
---

# Content here
```

3. The sidebar updates automatically based on folder structure

### Add a New Project

1. Create a new folder: `mkdir project-gamma`

2. Add to `docusaurus.config.ts`:

```typescript
plugins: [
  // ... existing plugins
  [
    '@docusaurus/plugin-content-docs',
    {
      id: 'project-gamma',
      path: 'project-gamma',
      routeBasePath: 'project-gamma',
      sidebarPath: './sidebars.ts',
    },
  ],
]
```

3. Update navbar in `docusaurus.config.ts` to add the project link

4. Create `project-gamma/intro.md` with project overview

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Vercel auto-detects Docusaurus and deploys
4. Done! Auto-deploys on every push to main

### Deploy to Netlify

1. Push your code to GitHub
2. Import project in [Netlify Dashboard](https://app.netlify.com/start)
3. Build settings are in `netlify.toml`
4. Deploy! Auto-deploys on every push

### Deploy to GitHub Pages

1. Update `docusaurus.config.ts`:
   - Set `organizationName` to your GitHub username
   - Set `projectName` to your repo name
   - Set `url` to `https://your-username.github.io`

2. Enable GitHub Pages in repo settings:
   - Settings → Pages → Source: GitHub Actions

3. Push to main branch - GitHub Actions will deploy automatically

## 🛠️ Development

### Available Scripts

```bash
npm start          # Start dev server (hot reload)
npm run build      # Build for production
npm run serve      # Serve production build locally
npm run clear      # Clear cache
npm run deploy     # Deploy to GitHub Pages
```

### Build Performance

- Initial build: ~20-30 seconds
- Hot reload: < 1 second
- Production build: Optimized and minified

## 📋 GitHub Projects Integration

### Set Up GitHub Projects

1. Create a new GitHub Project in your profile/org
2. Choose "Board" template for Kanban workflow
3. Add custom fields (Priority, Type, Effort, etc.)
4. Link to your documentation

### Issue Templates

Pre-configured templates in `.github/ISSUE_TEMPLATE/`:
- `bug_report.md` - Report bugs
- `feature_request.md` - Request features
- `documentation.md` - Documentation updates

### Linking Projects to Docs

Add roadmap links in your project documentation:

```markdown
## Roadmap

View the full roadmap: [Project Board](https://github.com/users/your-username/projects/1)
```

## 📖 Documentation

- [PRD.md](./PRD.md) - Product Requirements Document
- [TECHNICAL_SPECS.md](./TECHNICAL_SPECS.md) - Technical Specifications
- [Resources](/docs/resources/github-projects-guide) - Guides and templates

## 🎨 Customization

### Theme Colors

Edit `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #2e8555;
  --ifm-color-primary-dark: #29784c;
  /* ... */
}
```

### Logo and Favicon

Replace files in `static/img/`:
- `logo.svg` - Site logo
- `favicon.ico` - Browser favicon

## 🔧 Configuration

### Site Metadata

Edit `docusaurus.config.ts`:

```typescript
const config: Config = {
  title: 'Your Site Title',
  tagline: 'Your tagline',
  url: 'https://your-site.com',
  // ...
};
```

### Search Configuration

Using Lunr search (client-side, no setup required).

For Algolia (better for large sites):
1. Apply for [DocSearch](https://docsearch.algolia.com/)
2. Update config with Algolia credentials

## 📊 Performance

- Lighthouse Score: 95+ (all categories)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.0s
- Static site generation (no runtime server)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Docusaurus](https://docusaurus.io/)
- Hosted on [Vercel](https://vercel.com/) / [Netlify](https://netlify.com/) / [GitHub Pages](https://pages.github.com/)
- Task management with [GitHub Projects](https://github.com/features/issues)

## 📞 Support

- Check the [documentation](https://your-site.com/docs/intro)
- Open an [issue](https://github.com/your-github-username/content-management/issues)
- Review [templates](/docs/resources/templates) for guidance

---

**Built with ❤️ for managing technical projects and Micro SaaS documentation**
