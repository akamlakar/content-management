---
id: workflows
title: Common Workflows
sidebar_label: Workflows
sidebar_position: 3
description: Step-by-step workflows for common documentation tasks
---

# Common Workflows

This guide provides step-by-step workflows for common tasks you'll perform while maintaining your documentation.

## 📝 Adding New Documentation

### Workflow: Add a New Page to Existing Project

```mermaid
graph LR
    A[Create MD File] --> B[Add Frontmatter]
    B --> C[Write Content]
    C --> D[Test Locally]
    D --> E[Commit & Push]
    E --> F[Auto-Deploy]
```

**Steps:**

1. **Create the file** in the appropriate folder:
   ```bash
   touch project-alpha/guides/new-feature.md
   ```

2. **Add frontmatter**:
   ```markdown
   ---
   id: new-feature
   title: New Feature Guide
   sidebar_label: New Feature
   sidebar_position: 3
   ---
   ```

3. **Write your content** using Markdown

4. **Test locally**:
   ```bash
   npm start
   # Visit http://localhost:3000
   ```

5. **Commit and push**:
   ```bash
   git add project-alpha/guides/new-feature.md
   git commit -m "docs: add new feature guide"
   git push origin main
   ```

6. **Auto-deploy** - Site updates automatically!

---

## 🆕 Adding a New Project

### Workflow: Set Up Documentation for New Project

```mermaid
graph TB
    A[Create Folder] --> B[Configure Plugin]
    B --> C[Update Navbar]
    C --> D[Create Intro]
    D --> E[Add Content]
    E --> F[Test & Deploy]
```

**Steps:**

1. **Create project folder**:
   ```bash
   mkdir project-gamma
   ```

2. **Add plugin to `docusaurus.config.ts`**:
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
         editUrl: 'https://github.com/your-username/content-management/edit/main/',
       },
     ],
   ]
   ```

3. **Add to navbar dropdown**:
   ```typescript
   {
     type: 'dropdown',
     label: 'Projects',
     items: [
       // ... existing projects
       {
         type: 'doc',
         docId: 'overview',
         docsPluginId: 'project-gamma',
         label: 'Project Gamma',
       },
     ],
   }
   ```

4. **Create intro file**:
   ```bash
   touch project-gamma/intro.md
   ```
   
   Use the [Project Overview Template](/docs/resources/templates#-project-overview-template)

5. **Add documentation structure**:
   ```bash
   mkdir -p project-gamma/{getting-started,architecture,api,guides}
   ```

6. **Test and deploy**:
   ```bash
   npm run build
   git add .
   git commit -m "feat: add Project Gamma documentation"
   git push origin main
   ```

---

## 🔄 Updating Existing Documentation

### Workflow: Update Documentation Content

```mermaid
graph LR
    A[Find File] --> B[Edit Content]
    B --> C[Preview Changes]
    C --> D{Looks Good?}
    D -->|No| B
    D -->|Yes| E[Commit]
    E --> F[Push]
```

**Steps:**

1. **Locate the file** you want to update

2. **Edit the content** in your editor

3. **Preview changes**:
   ```bash
   npm start
   # Hot reload shows changes immediately
   ```

4. **Review changes** - Check formatting, links, images

5. **Commit changes**:
   ```bash
   git add path/to/file.md
   git commit -m "docs: update installation instructions"
   git push origin main
   ```

---

## 🎨 Customizing the Site

### Workflow: Change Theme Colors

```mermaid
graph LR
    A[Edit CSS] --> B[Choose Colors]
    B --> C[Test Light Mode]
    C --> D[Test Dark Mode]
    D --> E[Commit]
```

**Steps:**

1. **Open `src/css/custom.css`**

2. **Update color variables**:
   ```css
   :root {
     --ifm-color-primary: #2e8555;  /* Your brand color */
     --ifm-color-primary-dark: #29784c;
     --ifm-color-primary-darker: #277148;
     --ifm-color-primary-darkest: #205d3b;
     --ifm-color-primary-light: #33925d;
     --ifm-color-primary-lighter: #359962;
     --ifm-color-primary-lightest: #3cad6e;
   }
   ```

3. **Test in light mode**:
   ```bash
   npm start
   ```

4. **Test in dark mode** - Toggle theme in browser

5. **Commit changes**:
   ```bash
   git add src/css/custom.css
   git commit -m "style: update brand colors"
   git push origin main
   ```

### Workflow: Update Logo and Favicon

**Steps:**

1. **Prepare your images**:
   - Logo: SVG format (recommended) or PNG
   - Favicon: ICO or PNG (32x32 or 64x64)

2. **Replace files in `static/img/`**:
   ```bash
   cp /path/to/your-logo.svg static/img/logo.svg
   cp /path/to/your-favicon.ico static/img/favicon.ico
   ```

3. **Test**:
   ```bash
   npm start
   ```

4. **Commit**:
   ```bash
   git add static/img/
   git commit -m "style: update logo and favicon"
   git push origin main
   ```

---

## 🚀 Deployment Workflows

### Workflow: Deploy to Vercel

```mermaid
graph TB
    A[Push to GitHub] --> B[Vercel Detects Change]
    B --> C[Build Starts]
    C --> D[Build Complete]
    D --> E[Deploy Preview]
    E --> F{Main Branch?}
    F -->|Yes| G[Deploy Production]
    F -->|No| H[Preview Only]
```

**First-Time Setup:**

1. **Push code to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Select your repository
   - Vercel auto-detects Docusaurus
   - Click "Deploy"

3. **Update config** with your Vercel URL:
   ```typescript
   // docusaurus.config.ts
   url: 'https://your-project.vercel.app',
   ```

**Subsequent Deployments:**

1. **Make changes** to your documentation

2. **Commit and push**:
   ```bash
   git add .
   git commit -m "docs: update content"
   git push origin main
   ```

3. **Automatic deployment** - Vercel builds and deploys automatically!

### Workflow: Deploy to Netlify

**First-Time Setup:**

1. **Push to GitHub**

2. **Import to Netlify**:
   - Go to [app.netlify.com/start](https://app.netlify.com/start)
   - Select repository
   - Build settings auto-detected from `netlify.toml`
   - Click "Deploy"

3. **Update config**:
   ```typescript
   url: 'https://your-project.netlify.app',
   ```

**Subsequent Deployments:**

Same as Vercel - just push to GitHub!

---

## 🐛 Troubleshooting Workflows

### Workflow: Fix Build Errors

```mermaid
graph TB
    A[Build Fails] --> B[Check Error Message]
    B --> C{Error Type?}
    C -->|Broken Link| D[Fix Links]
    C -->|Syntax Error| E[Fix Markdown]
    C -->|Config Error| F[Fix Config]
    D --> G[Test Build]
    E --> G
    F --> G
    G --> H{Success?}
    H -->|No| B
    H -->|Yes| I[Deploy]
```

**Steps:**

1. **Read error message** carefully

2. **Common issues**:
   - **Broken links**: Check all `[text](link)` references
   - **Invalid frontmatter**: Check YAML syntax
   - **Missing files**: Ensure all referenced files exist
   - **Config errors**: Validate `docusaurus.config.ts` syntax

3. **Test locally**:
   ```bash
   npm run clear  # Clear cache
   npm run build  # Test build
   ```

4. **Fix issues** based on error messages

5. **Rebuild and verify**:
   ```bash
   npm run build
   npm run serve
   ```

### Workflow: Fix Broken Links

**Steps:**

1. **Build fails with broken link error**

2. **Note the broken link** from error message

3. **Find and fix**:
   - Update the link
   - Or remove if no longer needed
   - Or create the missing page

4. **Test**:
   ```bash
   npm run build
   ```

5. **Commit fix**:
   ```bash
   git add .
   git commit -m "fix: correct broken link in documentation"
   git push origin main
   ```

---

## 📋 GitHub Projects Workflows

### Workflow: Create and Link Project Board

```mermaid
graph LR
    A[Create Project] --> B[Add Fields]
    B --> C[Create Views]
    C --> D[Add Issues]
    D --> E[Link in Docs]
```

**Steps:**

1. **Create GitHub Project**:
   - Go to your GitHub profile → Projects
   - Click "New project"
   - Choose "Board" template

2. **Add custom fields**:
   - Priority (High, Medium, Low)
   - Type (Bug, Feature, Docs)
   - Effort (XS, S, M, L, XL)
   - Project (Alpha, Beta, etc.)

3. **Create views**:
   - Kanban board
   - Table view
   - Roadmap timeline

4. **Add issues** to your project

5. **Link in documentation**:
   ```markdown
   ## Roadmap
   
   View our project roadmap: [Project Board](https://github.com/users/your-username/projects/1)
   ```

### Workflow: Create Issue from Documentation

**Steps:**

1. **Identify documentation need** while writing

2. **Create issue**:
   - Go to repository → Issues → New Issue
   - Use appropriate template
   - Add labels and project

3. **Reference in docs**:
   ```markdown
   :::note
   This feature is planned. Track progress in [Issue #123](https://github.com/user/repo/issues/123)
   :::
   ```

4. **Update docs** when issue is resolved

---

## 🔍 Search Optimization

### Workflow: Improve Search Results

**Steps:**

1. **Use descriptive titles** in frontmatter:
   ```markdown
   ---
   title: Complete Guide to API Authentication
   description: Learn how to authenticate API requests using JWT tokens
   ---
   ```

2. **Add relevant tags**:
   ```markdown
   ---
   tags: [api, authentication, jwt, security]
   ---
   ```

3. **Use clear headings** in content

4. **Include keywords** naturally in text

5. **Rebuild** to update search index:
   ```bash
   npm run build
   ```

---

## 📊 Content Organization

### Workflow: Reorganize Documentation Structure

```mermaid
graph TB
    A[Plan Structure] --> B[Create Folders]
    B --> C[Move Files]
    C --> D[Update Links]
    D --> E[Update Sidebar]
    E --> F[Test]
```

**Steps:**

1. **Plan new structure** - Sketch folder hierarchy

2. **Create folders**:
   ```bash
   mkdir -p project-alpha/new-section
   ```

3. **Move files**:
   ```bash
   mv project-alpha/old-location/file.md project-alpha/new-section/
   ```

4. **Update internal links** in moved files

5. **Update `sidebar_position`** in frontmatter

6. **Test thoroughly**:
   ```bash
   npm run build  # Check for broken links
   npm start      # Verify navigation
   ```

7. **Commit changes**:
   ```bash
   git add .
   git commit -m "refactor: reorganize documentation structure"
   git push origin main
   ```

---

## 💡 Tips for Efficient Workflows

### Use Git Aliases

Add to `~/.gitconfig`:

```ini
[alias]
  docs = "commit -m 'docs: "
  fix = "commit -m 'fix: "
  feat = "commit -m 'feat: "
```

Usage:
```bash
git add .
git docs update API documentation"
git push
```

### Create Documentation Templates

Save commonly used structures as templates in `docs/resources/templates.md`

### Use VS Code Snippets

Create Markdown snippets for frontmatter, admonitions, etc.

### Batch Updates

When making similar changes across multiple files:

```bash
# Find and replace across files
find . -name "*.md" -exec sed -i '' 's/old-text/new-text/g' {} +
```

### Regular Maintenance

Schedule regular documentation reviews:
- Weekly: Check for outdated content
- Monthly: Review analytics and update popular pages
- Quarterly: Major reorganization if needed

---

## 📚 Related Resources

- [Templates](/docs/resources/templates) - Documentation templates
- [GitHub Projects Guide](/docs/resources/github-projects-guide) - Project management
- [Contributing Guidelines](https://github.com/your-github-username/content-management/blob/main/CONTRIBUTING.md) - Contribution workflow

---

**Need help?** Open an issue or check the [Getting Started Guide](https://github.com/your-github-username/content-management/blob/main/GETTING_STARTED.md)
