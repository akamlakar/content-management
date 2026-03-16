# Getting Started Guide

Welcome to your new **Projects Hub**! This guide will help you get up and running quickly.

## ✅ What's Been Set Up

Your Docusaurus + GitHub Projects content management system is ready with:

- ✅ **Docusaurus 3.0.1** - Static site generator
- ✅ **Multi-Project Documentation** - Project Alpha & Project Beta templates
- ✅ **Search Functionality** - Lunr search (client-side)
- ✅ **Mermaid Diagrams** - For architecture visualization
- ✅ **Dark Mode** - Automatic theme switching
- ✅ **Deployment Configs** - Vercel, Netlify, GitHub Pages ready
- ✅ **GitHub Issue Templates** - Bug reports, features, docs
- ✅ **Documentation Templates** - Ready-to-use templates
- ✅ **Responsive Design** - Mobile-friendly

## 🚀 Quick Start

### 1. Start Development Server

```bash
npm start
```

This will open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Explore the Site

- **Homepage** - Overview of all projects
- **Resources** - Guides and templates
- **Projects Dropdown** - Access Project Alpha and Project Beta docs
- **Search** - Try the search bar (top right)
- **Dark Mode** - Toggle theme (top right)

### 3. Test the Build

```bash
npm run build
npm run serve
```

This builds the production version and serves it locally at [http://localhost:3000](http://localhost:3000).

## 📝 Next Steps

### Step 1: Customize Site Metadata

Edit `docusaurus.config.ts`:

```typescript
const config: Config = {
  title: 'Your Projects Hub',  // Change this
  tagline: 'Your custom tagline',  // Change this
  url: 'https://your-domain.com',  // Your production URL
  organizationName: 'your-github-username',  // Your GitHub username
  projectName: 'content-management',  // Your repo name
};
```

### Step 2: Replace Project Templates

#### For Project Alpha:

1. Edit `project-alpha/intro.md` with your actual project info
2. Add more documentation files:
   - `project-alpha/getting-started/installation.md`
   - `project-alpha/architecture/overview.md`
   - `project-alpha/api/endpoints.md`

#### For Project Beta:

Same structure as Project Alpha in the `project-beta/` folder.

### Step 3: Update Resources

Edit the resource documentation:
- `docs/intro.md` - Main introduction
- `docs/resources/github-projects-guide.md` - GitHub Projects guide
- `docs/resources/templates.md` - Documentation templates

### Step 4: Remove Tutorial Content (Optional)

Delete the default tutorial folders if you don't need them:

```bash
rm -rf docs/tutorial-basics docs/tutorial-extras
```

Then update `sidebars.ts` to remove references to these folders.

### Step 5: Add Your Own Projects

To add a new project (e.g., "Project Gamma"):

1. **Create folder:**
   ```bash
   mkdir project-gamma
   ```

2. **Add to `docusaurus.config.ts`:**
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
         editUrl: 'https://github.com/your-github-username/content-management/edit/main/',
       },
     ],
   ]
   ```

3. **Add to navbar dropdown:**
   ```typescript
   {
     type: 'doc',
     docId: 'overview',
     docsPluginId: 'project-gamma',
     label: 'Project Gamma',
   },
   ```

4. **Create intro file:**
   ```bash
   touch project-gamma/intro.md
   ```

### Step 6: Set Up GitHub Projects

1. Go to your GitHub profile → Projects → New Project
2. Choose "Board" template
3. Add custom fields:
   - Priority (High, Medium, Low)
   - Type (Bug, Feature, Documentation)
   - Effort (XS, S, M, L, XL)
4. Link the project URL in your documentation

See the [GitHub Projects Guide](/docs/resources/github-projects-guide) for detailed instructions.

## 🚀 Deployment

### Option 1: Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Docusaurus
5. Click "Deploy"
6. Done! Auto-deploys on every push to main

**Update your URL in `docusaurus.config.ts`:**
```typescript
url: 'https://your-project.vercel.app',
```

### Option 2: Deploy to Netlify

1. Push your code to GitHub
2. Go to [app.netlify.com/start](https://app.netlify.com/start)
3. Import your repository
4. Build settings are in `netlify.toml` (already configured)
5. Click "Deploy"
6. Done! Auto-deploys on every push

**Update your URL in `docusaurus.config.ts`:**
```typescript
url: 'https://your-project.netlify.app',
```

### Option 3: Deploy to GitHub Pages

1. **Update `docusaurus.config.ts`:**
   ```typescript
   url: 'https://your-username.github.io',
   baseUrl: '/content-management/',  // Your repo name
   organizationName: 'your-username',
   projectName: 'content-management',
   ```

2. **Enable GitHub Pages:**
   - Go to repo Settings → Pages
   - Source: GitHub Actions

3. **Push to main branch:**
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push origin main
   ```

4. GitHub Actions will automatically deploy (see `.github/workflows/deploy.yml`)

## 🎨 Customization

### Change Theme Colors

Edit `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #2e8555;  /* Change to your brand color */
  --ifm-color-primary-dark: #29784c;
  /* ... other color variations */
}
```

### Update Logo and Favicon

Replace these files in `static/img/`:
- `logo.svg` - Your site logo
- `favicon.ico` - Browser favicon

### Customize Homepage

Edit `src/pages/index.tsx` to create a custom homepage.

## 📚 Documentation Best Practices

### 1. Use Frontmatter

Every Markdown file should have frontmatter:

```markdown
---
id: unique-id
title: Page Title
sidebar_label: Short Label
sidebar_position: 1
description: SEO description
---
```

### 2. Organize with Folders

```
project-alpha/
├── intro.md
├── getting-started/
│   ├── installation.md
│   └── configuration.md
├── architecture/
│   └── overview.md
└── api/
    └── endpoints.md
```

### 3. Use Mermaid Diagrams

```markdown
\`\`\`mermaid
graph LR
    A[Client] --> B[API]
    B --> C[Database]
\`\`\`
```

### 4. Add Admonitions

```markdown
:::tip
This is a helpful tip!
:::

:::warning
This is a warning!
:::

:::danger
This is dangerous!
:::
```

### 5. Link Between Docs

```markdown
See [Installation Guide](./getting-started/installation)
```

## 🔧 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
npm run clear
npm run build
```

### Search Not Working

Search is built during the build process. Make sure to run `npm run build` first.

### Port Already in Use

```bash
# Use a different port
npm start -- --port 3001
```

### Hot Reload Not Working

```bash
# Restart the dev server
# Press Ctrl+C to stop
npm start
```

## 📖 Learn More

- [PRD.md](./PRD.md) - Full product requirements
- [TECHNICAL_SPECS.md](./TECHNICAL_SPECS.md) - Technical specifications
- [README.md](./README.md) - Project overview
- [Docusaurus Documentation](https://docusaurus.io/docs)
- [GitHub Projects Guide](https://docs.github.com/en/issues/planning-and-tracking-with-projects)

## 💡 Tips

1. **Commit Often** - Version control is your friend
2. **Use Templates** - See `docs/resources/templates.md`
3. **Test Builds** - Run `npm run build` before deploying
4. **Keep It Simple** - Start with basic docs, expand later
5. **Link Everything** - Cross-reference related documentation

## 🎯 Your First Tasks

- [ ] Update site metadata in `docusaurus.config.ts`
- [ ] Replace Project Alpha/Beta with your actual projects
- [ ] Set up GitHub Projects board
- [ ] Create GitHub issue templates
- [ ] Deploy to Vercel/Netlify/GitHub Pages
- [ ] Add your first documentation
- [ ] Share with your team!

## 🆘 Need Help?

- Check the [Templates](/docs/resources/templates)
- Review the [GitHub Projects Guide](/docs/resources/github-projects-guide)
- Read the [Docusaurus Docs](https://docusaurus.io/docs)
- Open an issue in your repository

---

**Happy documenting! 🚀**
