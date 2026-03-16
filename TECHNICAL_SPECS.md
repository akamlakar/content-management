# Technical Specifications
## Personal Content Management System - Docusaurus + GitHub Projects

**Version:** 1.0  
**Date:** March 16, 2026  
**Status:** Draft

---

## 1. System Architecture

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Developer Workflow                       │
│  (Local Development → Git Push → Auto Deploy)                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Git Repository                          │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │  Markdown Docs   │  │  Docusaurus      │                │
│  │  /docs/*         │  │  Config          │                │
│  └──────────────────┘  └──────────────────┘                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    CI/CD Pipeline                            │
│  (GitHub Actions / Vercel / Netlify)                         │
│  • Build Docusaurus                                          │
│  • Run tests & checks                                        │
│  • Deploy static files                                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   Static Hosting (CDN)                       │
│  Vercel / Netlify / GitHub Pages / Cloudflare                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      End Users                               │
│  • Documentation readers                                     │
│  • Project stakeholders                                      │
│  • Future self                                               │
└─────────────────────────────────────────────────────────────┘

External Integration:
┌─────────────────────────────────────────────────────────────┐
│                    GitHub Projects                           │
│  • Task boards (Kanban, Roadmap)                            │
│  • Issues & Milestones                                       │
│  • Embedded via iframe or links                              │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Component Diagram

```
Docusaurus Site
├── Core (@docusaurus/core)
│   ├── Static Site Generator
│   ├── React Runtime
│   └── Plugin System
│
├── Preset Classic (@docusaurus/preset-classic)
│   ├── Docs Plugin (multi-instance)
│   ├── Blog Plugin (optional)
│   ├── Pages Plugin
│   └── Theme Classic
│
├── Custom Plugins
│   ├── Mermaid Diagrams
│   ├── Search (Algolia or Lunr)
│   └── Custom MDX Components
│
├── Content
│   ├── /docs (main documentation)
│   ├── /project-alpha (project 1 docs)
│   ├── /project-beta (project 2 docs)
│   ├── /blog (optional updates)
│   └── /src/pages (custom pages)
│
└── Configuration
    ├── docusaurus.config.js
    ├── sidebars.js
    └── package.json
```

---

## 2. Technology Stack

### 2.1 Core Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@docusaurus/core` | `^3.1.0` | Core framework |
| `@docusaurus/preset-classic` | `^3.1.0` | Standard documentation preset |
| `react` | `^18.2.0` | UI framework |
| `react-dom` | `^18.2.0` | React DOM renderer |
| `node` | `>=18.0.0` | Runtime environment |

### 2.2 Recommended Plugins

| Plugin | Purpose | Priority |
|--------|---------|----------|
| `@docusaurus/theme-mermaid` | Diagram rendering | High |
| `@docusaurus/plugin-content-docs` | Multi-docs support | High |
| `docusaurus-lunr-search` | Client-side search | Medium |
| `@docusaurus/plugin-google-gtag` | Analytics | Low |
| `@docusaurus/plugin-sitemap` | SEO | Medium |
| `docusaurus-plugin-sass` | Custom styling | Low |

### 2.3 Development Tools

| Tool | Purpose |
|------|---------|
| `prettier` | Code formatting |
| `eslint` | Code linting |
| `husky` | Git hooks (optional) |
| `lint-staged` | Pre-commit checks (optional) |

---

## 3. Project Structure

### 3.1 Directory Layout

```
content-management/
├── .github/
│   ├── workflows/
│   │   ├── deploy.yml              # CI/CD pipeline
│   │   └── link-check.yml          # Link validation
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       ├── feature_request.md
│       └── documentation.md
│
├── docs/                            # Main documentation
│   ├── intro.md
│   ├── getting-started/
│   │   ├── installation.md
│   │   └── configuration.md
│   └── resources/
│       ├── github-projects-guide.md
│       └── templates.md
│
├── project-alpha/                   # Project 1 docs (multi-instance)
│   ├── intro.md
│   ├── architecture/
│   ├── api/
│   ├── guides/
│   └── changelog.md
│
├── project-beta/                    # Project 2 docs (multi-instance)
│   └── [same structure as project-alpha]
│
├── blog/                            # Optional blog
│   ├── 2026-03-16-welcome.md
│   └── authors.yml
│
├── src/
│   ├── components/                  # Custom React components
│   │   ├── GitHubProjectEmbed.tsx
│   │   ├── ProjectCard.tsx
│   │   └── RoadmapTimeline.tsx
│   ├── css/
│   │   └── custom.css              # Custom styles
│   └── pages/                       # Custom pages
│       ├── index.tsx               # Homepage
│       └── projects.tsx            # All projects overview
│
├── static/
│   ├── img/                        # Images and assets
│   │   ├── logo.svg
│   │   └── favicon.ico
│   └── .nojekyll                   # For GitHub Pages
│
├── docusaurus.config.js            # Main configuration
├── sidebars.js                     # Sidebar configuration
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── PRD.md                          # This document
└── TECHNICAL_SPECS.md              # Technical specifications
```

### 3.2 Configuration Files

#### 3.2.1 `docusaurus.config.js` Structure

```javascript
module.exports = {
  // Site metadata
  title: 'My Projects Hub',
  tagline: 'Technical Documentation & Project Management',
  url: 'https://your-site.vercel.app',
  baseUrl: '/',
  
  // Deployment config
  organizationName: 'your-github-username',
  projectName: 'content-management',
  
  // Multi-docs configuration
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'project-alpha',
        path: 'project-alpha',
        routeBasePath: 'project-alpha',
        sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'project-beta',
        path: 'project-beta',
        routeBasePath: 'project-beta',
        sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
  ],
  
  // Presets
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/your-username/content-management/edit/main/',
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
  
  // Theme configuration
  themeConfig: {
    navbar: { /* ... */ },
    footer: { /* ... */ },
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
  },
};
```

#### 3.2.2 `package.json` Scripts

```json
{
  "scripts": {
    "docusaurus": "docusaurus",
    "start": "docusaurus start",
    "build": "docusaurus build",
    "swizzle": "docusaurus swizzle",
    "deploy": "docusaurus deploy",
    "clear": "docusaurus clear",
    "serve": "docusaurus serve",
    "write-translations": "docusaurus write-translations",
    "write-heading-ids": "docusaurus write-heading-ids",
    "format": "prettier --write \"**/*.{js,jsx,ts,tsx,md,mdx}\"",
    "lint": "eslint \"**/*.{js,jsx,ts,tsx}\""
  }
}
```

---

## 4. Data Models

### 4.1 Documentation Frontmatter Schema

```yaml
---
id: unique-page-id                    # Required: URL slug
title: Page Title                     # Required: Display title
sidebar_label: Short Label            # Optional: Sidebar text
sidebar_position: 1                   # Optional: Order in sidebar
description: SEO description          # Optional: Meta description
tags: [tag1, tag2]                    # Optional: Categorization
keywords: [keyword1, keyword2]        # Optional: SEO keywords
last_update:                          # Optional: Last modified
  date: 2026-03-16
  author: Your Name
---
```

### 4.2 Project Metadata Schema

```typescript
interface ProjectMetadata {
  id: string;                         // Unique project identifier
  name: string;                       // Display name
  description: string;                // Short description
  status: 'active' | 'maintenance' | 'archived';
  techStack: string[];                // Technologies used
  repository?: string;                // GitHub repo URL
  liveUrl?: string;                   // Production URL
  githubProject?: string;             // GitHub Projects URL
  docsPath: string;                   // Path to docs folder
  icon?: string;                      // Project icon/logo
  color?: string;                     // Theme color
}
```

### 4.3 GitHub Projects Structure

```typescript
interface GitHubProject {
  id: string;
  name: string;
  url: string;
  views: {
    kanban: string;                   // Kanban board URL
    table: string;                    // Table view URL
    roadmap: string;                  // Roadmap view URL
  };
  fields: {
    status: string[];                 // Status options
    priority: string[];               // Priority levels
    project: string[];                // Project tags
    type: string[];                   // Issue types
  };
}
```

---

## 5. API Specifications

### 5.1 GitHub API Integration (Optional)

#### 5.1.1 Fetch Project Data

```typescript
// Endpoint: GitHub GraphQL API
// Purpose: Fetch project board data for embedding

query GetProjectData($owner: String!, $number: Int!) {
  user(login: $owner) {
    projectV2(number: $number) {
      title
      url
      items(first: 20) {
        nodes {
          id
          content {
            ... on Issue {
              title
              state
              url
              labels(first: 5) {
                nodes {
                  name
                }
              }
            }
          }
        }
      }
    }
  }
}
```

#### 5.1.2 Authentication

```javascript
// Use GitHub Personal Access Token (PAT)
// Scope required: read:project
// Store in environment variable: GITHUB_TOKEN
```

### 5.2 Search API (Algolia - Optional)

```javascript
// Algolia DocSearch configuration
{
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_SEARCH_API_KEY',
  indexName: 'YOUR_INDEX_NAME',
  contextualSearch: true,
  searchParameters: {
    facetFilters: ['language:en', 'version:current'],
  },
}
```

---

## 6. Deployment Specifications

### 6.1 Vercel Configuration

#### 6.1.1 `vercel.json`

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start",
  "installCommand": "npm install",
  "framework": "docusaurus",
  "regions": ["iad1"],
  "github": {
    "silent": true
  }
}
```

#### 6.1.2 Environment Variables

```bash
# Optional: For Algolia search
ALGOLIA_APP_ID=your_app_id
ALGOLIA_API_KEY=your_api_key
ALGOLIA_INDEX_NAME=your_index

# Optional: For analytics
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Optional: For GitHub API
GITHUB_TOKEN=ghp_xxxxxxxxxxxx
```

### 6.2 Netlify Configuration

#### 6.2.1 `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

### 6.3 GitHub Pages Configuration

#### 6.3.1 GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  pull_request:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build website
        run: npm run build
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: build

  deploy:
    if: github.ref == 'refs/heads/main'
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

---

## 7. Performance Specifications

### 7.1 Build Performance

| Metric | Target | Measurement |
|--------|--------|-------------|
| Initial build time | < 30s | `npm run build` |
| Incremental build | < 10s | Hot reload time |
| Bundle size (JS) | < 500KB | Gzipped |
| Bundle size (CSS) | < 100KB | Gzipped |
| Total page weight | < 1MB | First load |

### 7.2 Runtime Performance

| Metric | Target | Tool |
|--------|--------|------|
| First Contentful Paint | < 1.5s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Time to Interactive | < 3.0s | Lighthouse |
| Cumulative Layout Shift | < 0.1 | Lighthouse |
| Total Blocking Time | < 300ms | Lighthouse |

### 7.3 Optimization Strategies

```javascript
// 1. Code splitting by route
// Docusaurus handles this automatically

// 2. Image optimization
// Use WebP format, lazy loading
<img loading="lazy" src="image.webp" alt="description" />

// 3. Minimize JavaScript
// Tree-shaking, minification (automatic in production)

// 4. CSS optimization
// Critical CSS inlining (automatic)

// 5. Caching strategy
// Static assets: Cache-Control: public, max-age=31536000
// HTML: Cache-Control: public, max-age=0, must-revalidate
```

---

## 8. Security Specifications

### 8.1 Content Security Policy

```javascript
// docusaurus.config.js
module.exports = {
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        'http-equiv': 'Content-Security-Policy',
        content: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.github.com;",
      },
    },
  ],
};
```

### 8.2 Dependency Security

```json
// package.json
{
  "scripts": {
    "audit": "npm audit",
    "audit:fix": "npm audit fix"
  }
}
```

```yaml
# .github/workflows/security.yml
name: Security Audit

on:
  schedule:
    - cron: '0 0 * * 0'  # Weekly
  workflow_dispatch:

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm audit --audit-level=moderate
```

### 8.3 Secrets Management

```bash
# Never commit these to Git
.env
.env.local
.env.production

# Use platform-specific environment variables
# Vercel: Project Settings → Environment Variables
# Netlify: Site Settings → Build & Deploy → Environment
# GitHub: Repository Settings → Secrets and Variables
```

---

## 9. Testing Specifications

### 9.1 Build Testing

```bash
# Test successful build
npm run build

# Expected output:
# ✔ Client build successful
# ✔ Server build successful
# Success! Generated static files in "build"
```

### 9.2 Link Validation

```yaml
# .github/workflows/link-check.yml
name: Check Links

on:
  push:
    branches: [main]
  pull_request:

jobs:
  link-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: gaurav-nelson/github-action-markdown-link-check@v1
        with:
          use-quiet-mode: 'yes'
          config-file: '.github/link-check-config.json'
```

### 9.3 Accessibility Testing

```bash
# Install pa11y-ci
npm install --save-dev pa11y-ci

# Run accessibility tests
npx pa11y-ci --sitemap http://localhost:3000/sitemap.xml
```

### 9.4 Visual Regression Testing (Optional)

```bash
# Using Percy or Chromatic
npm install --save-dev @percy/cli

# Take snapshots
npx percy snapshot build/
```

---

## 10. Monitoring & Analytics

### 10.1 Analytics Integration

```javascript
// Google Analytics 4
module.exports = {
  presets: [
    [
      'classic',
      {
        gtag: {
          trackingID: 'G-XXXXXXXXXX',
          anonymizeIP: true,
        },
      },
    ],
  ],
};
```

### 10.2 Performance Monitoring

```javascript
// Vercel Analytics (automatic)
// No configuration needed

// Or use Plausible (privacy-friendly)
module.exports = {
  scripts: [
    {
      src: 'https://plausible.io/js/script.js',
      'data-domain': 'your-domain.com',
      defer: true,
    },
  ],
};
```

### 10.3 Error Tracking (Optional)

```javascript
// Sentry integration
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV,
});
```

---

## 11. Maintenance & Operations

### 11.1 Update Strategy

```bash
# Check for updates
npm outdated

# Update Docusaurus
npm install @docusaurus/core@latest @docusaurus/preset-classic@latest

# Update all dependencies (carefully)
npm update

# Test after updates
npm run build
npm run serve
```

### 11.2 Backup Strategy

```bash
# Git is the primary backup
# Ensure regular commits and pushes

# Additional backup (optional)
# - GitHub repository is automatically backed up
# - Clone to multiple locations
# - Export to external storage periodically
```

### 11.3 Rollback Procedure

```bash
# Revert to previous deployment
# Vercel: Dashboard → Deployments → Promote to Production
# Netlify: Deploys → Click on previous deploy → Publish deploy
# GitHub Pages: Revert commit and push

git revert HEAD
git push origin main
```

---

## 12. Development Workflow

### 12.1 Local Development

```bash
# 1. Clone repository
git clone https://github.com/your-username/content-management.git
cd content-management

# 2. Install dependencies
npm install

# 3. Start development server
npm start

# 4. Open browser
# http://localhost:3000

# 5. Make changes
# Edit files in /docs, /project-alpha, etc.
# Changes auto-reload

# 6. Build for production
npm run build

# 7. Test production build locally
npm run serve
```

### 12.2 Content Creation Workflow

```bash
# 1. Create new documentation file
touch docs/new-guide.md

# 2. Add frontmatter
---
id: new-guide
title: New Guide
sidebar_position: 3
---

# 3. Write content in Markdown/MDX

# 4. Preview locally
npm start

# 5. Commit and push
git add docs/new-guide.md
git commit -m "Add new guide"
git push origin main

# 6. Automatic deployment triggers
```

### 12.3 Adding New Project

```bash
# 1. Create project folder
mkdir project-gamma

# 2. Add to docusaurus.config.js
plugins: [
  [
    '@docusaurus/plugin-content-docs',
    {
      id: 'project-gamma',
      path: 'project-gamma',
      routeBasePath: 'project-gamma',
      sidebarPath: require.resolve('./sidebars.js'),
    },
  ],
]

# 3. Create initial docs
touch project-gamma/intro.md

# 4. Update navbar
navbar: {
  items: [
    {
      type: 'doc',
      docId: 'intro',
      docsPluginId: 'project-gamma',
      position: 'left',
      label: 'Project Gamma',
    },
  ],
}
```

---

## 13. Troubleshooting Guide

### 13.1 Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| Build fails | Syntax error in config | Check `docusaurus.config.js` |
| Search not working | Missing plugin | Install search plugin |
| Images not loading | Wrong path | Use `/img/` for static assets |
| Sidebar not updating | Cache issue | Run `npm run clear` |
| Slow build | Too many files | Enable incremental builds |

### 13.2 Debug Commands

```bash
# Clear cache
npm run clear

# Verbose build
npm run build -- --verbose

# Check for broken links
npm run build && npx broken-link-checker http://localhost:3000

# Analyze bundle size
npm run build -- --bundle-analyzer
```

---

## 14. Compliance & Standards

### 14.1 Web Standards

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with fallbacks
- **ES2020+**: Modern JavaScript with transpilation
- **WCAG 2.1 AA**: Accessibility compliance
- **SEO**: Schema.org markup, meta tags

### 14.2 Code Standards

```javascript
// Prettier configuration
{
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2
}

// ESLint configuration
{
  "extends": ["eslint:recommended", "plugin:react/recommended"],
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error"
  }
}
```

---

## 15. Appendix

### 15.1 Useful Commands Reference

```bash
# Development
npm start                    # Start dev server
npm run build               # Production build
npm run serve               # Serve production build
npm run clear               # Clear cache

# Maintenance
npm outdated                # Check for updates
npm audit                   # Security audit
npm run format              # Format code
npm run lint                # Lint code

# Deployment
git push origin main        # Auto-deploy (Vercel/Netlify)
npm run deploy              # Manual deploy (GitHub Pages)
```

### 15.2 Resource Links

- **Docusaurus Docs**: https://docusaurus.io/docs
- **MDX Docs**: https://mdxjs.com/
- **Mermaid Docs**: https://mermaid.js.org/
- **GitHub Projects**: https://docs.github.com/en/issues/planning-and-tracking-with-projects
- **Vercel Docs**: https://vercel.com/docs
- **Netlify Docs**: https://docs.netlify.com/

### 15.3 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-16 | Initial technical specifications |

---

**End of Technical Specifications**
