# Contributing Guidelines

Thank you for your interest in contributing to this documentation project! This guide will help you get started.

## 🎯 Ways to Contribute

### 1. Documentation Updates
- Fix typos or grammatical errors
- Improve clarity and readability
- Add missing information
- Update outdated content
- Add code examples

### 2. New Documentation
- Create guides for new features
- Write tutorials
- Add API documentation
- Document best practices

### 3. Bug Reports
- Report broken links
- Report rendering issues
- Report incorrect information

### 4. Feature Requests
- Suggest new documentation sections
- Propose improvements to structure
- Request new templates

## 📝 Documentation Standards

### File Naming
- Use lowercase with hyphens: `getting-started.md`
- Be descriptive: `api-authentication.md` not `auth.md`
- Use `.md` extension for Markdown files

### Frontmatter
Every Markdown file should include frontmatter:

```markdown
---
id: unique-id
title: Page Title
sidebar_label: Short Label
sidebar_position: 1
description: Brief description for SEO
tags: [tag1, tag2]
---
```

### Writing Style
- **Be Clear**: Use simple, direct language
- **Be Concise**: Get to the point quickly
- **Be Consistent**: Follow existing patterns
- **Be Helpful**: Include examples and explanations

### Code Examples
- Always include language identifier in code blocks
- Add comments to explain complex code
- Test code examples before committing
- Use realistic, practical examples

```markdown
\`\`\`javascript
// Good: Clear, commented, practical
const fetchData = async () => {
  const response = await fetch('/api/data');
  return response.json();
};
\`\`\`
```

### Headings
- Use sentence case: "Getting started" not "Getting Started"
- One H1 per page (the title)
- Use H2 for main sections
- Use H3 for subsections
- Don't skip heading levels

### Links
- Use relative links for internal pages: `[Guide](./guide.md)`
- Use absolute URLs for external links
- Always add descriptive link text (not "click here")
- Test all links before committing

### Images
- Store images in `static/img/`
- Use descriptive filenames
- Optimize images (compress, resize)
- Add alt text for accessibility
- Use WebP format when possible

```markdown
![Descriptive alt text](/img/screenshot.png)
```

## 🔧 Development Workflow

### 1. Fork and Clone
```bash
# Fork the repository on GitHub
git clone https://github.com/your-username/content-management.git
cd content-management
```

### 2. Create a Branch
```bash
# Create a descriptive branch name
git checkout -b docs/improve-getting-started
git checkout -b fix/broken-link-in-api-docs
git checkout -b feature/add-deployment-guide
```

### 3. Make Changes
```bash
# Install dependencies
npm install

# Start development server
npm start

# Make your changes
# Test locally at http://localhost:3000
```

### 4. Test Your Changes
```bash
# Build the site
npm run build

# Serve the built site
npm run serve

# Check for broken links
npm run build
```

### 5. Commit Your Changes
```bash
# Stage your changes
git add .

# Commit with a descriptive message
git commit -m "docs: improve getting started guide"
git commit -m "fix: correct broken link in API documentation"
git commit -m "feat: add deployment guide for Vercel"
```

#### Commit Message Format
Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

- `docs:` - Documentation changes
- `fix:` - Bug fixes
- `feat:` - New features
- `style:` - Formatting changes
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

### 6. Push and Create Pull Request
```bash
# Push to your fork
git push origin docs/improve-getting-started

# Go to GitHub and create a Pull Request
```

## 📋 Pull Request Guidelines

### Before Submitting
- [ ] Test your changes locally
- [ ] Run `npm run build` successfully
- [ ] Check for broken links
- [ ] Update related documentation
- [ ] Follow the style guide
- [ ] Add yourself to contributors (if first contribution)

### PR Description Template
```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] Documentation update
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change

## Changes Made
- List specific changes
- Be detailed but concise

## Screenshots (if applicable)
Add screenshots for visual changes

## Checklist
- [ ] Tested locally
- [ ] Build passes
- [ ] Documentation updated
- [ ] Follows style guide
```

### Review Process
1. Maintainer reviews your PR
2. Address any feedback or requested changes
3. Once approved, PR will be merged
4. Changes will auto-deploy to production

## 🎨 Style Guide

### Markdown
- Use ATX-style headings (`#` not underlines)
- Use fenced code blocks (```) not indented
- Use `-` for unordered lists
- Use `1.` for ordered lists (auto-numbering)
- Add blank lines around headings and code blocks

### Admonitions
Use Docusaurus admonitions for callouts:

```markdown
:::tip
Helpful tip for users
:::

:::warning
Important warning
:::

:::danger
Critical information
:::

:::info
Additional information
:::

:::note
General note
:::
```

### Mermaid Diagrams
Use Mermaid for diagrams:

```markdown
\`\`\`mermaid
graph LR
    A[Start] --> B[Process]
    B --> C[End]
\`\`\`
```

## 🐛 Reporting Issues

### Before Creating an Issue
- Search existing issues to avoid duplicates
- Check if it's already documented
- Verify it's actually an issue

### Issue Template
```markdown
**Description**
Clear description of the issue

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- Browser: Chrome 120
- OS: macOS
- Version: 1.0.0
```

## 📚 Resources

### Documentation
- [Docusaurus Documentation](https://docusaurus.io/docs)
- [Markdown Guide](https://www.markdownguide.org/)
- [Mermaid Documentation](https://mermaid.js.org/)

### Internal Guides
- [Templates](./docs/resources/templates.md)
- [Getting Started](./GETTING_STARTED.md)
- [Technical Specs](./TECHNICAL_SPECS.md)

## 🏆 Recognition

Contributors will be:
- Listed in the project README
- Mentioned in release notes
- Credited in documentation

## 💬 Questions?

- Open a [Discussion](https://github.com/your-username/content-management/discussions)
- Create an [Issue](https://github.com/your-username/content-management/issues)
- Check existing documentation

## 📜 Code of Conduct

### Our Standards
- Be respectful and inclusive
- Accept constructive criticism
- Focus on what's best for the project
- Show empathy towards others

### Unacceptable Behavior
- Harassment or discrimination
- Trolling or insulting comments
- Personal or political attacks
- Publishing others' private information

### Enforcement
Violations may result in:
1. Warning
2. Temporary ban
3. Permanent ban

Report issues to the project maintainers.

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

**Thank you for contributing! 🎉**
