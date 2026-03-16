---
id: github-projects-guide
title: GitHub Projects Guide
sidebar_label: GitHub Projects Guide
sidebar_position: 1
description: Complete guide to using GitHub Projects for task and project management
---

# GitHub Projects Guide

Learn how to use **GitHub Projects** to manage tasks, features, and roadmaps for your Micro SaaS applications.

## 🎯 What is GitHub Projects?

GitHub Projects is a flexible, project management tool that integrates directly with your GitHub repositories. It provides:

- **Kanban boards** for visual task management
- **Table views** for detailed issue tracking
- **Roadmap views** for timeline planning
- **Custom fields** for categorization and prioritization
- **Automation** for workflow efficiency

## 🚀 Getting Started

### 1. Create a New Project

1. Go to your GitHub profile or organization
2. Click on **Projects** tab
3. Click **New project**
4. Choose a template:
   - **Board** - Kanban-style workflow
   - **Table** - Spreadsheet-like view
   - **Roadmap** - Timeline-based planning

### 2. Set Up Your Board

#### Recommended Columns (Kanban View)

```
📋 Backlog → 📝 To Do → 🚧 In Progress → 👀 In Review → ✅ Done
```

#### Custom Fields to Add

| Field Name | Type | Options |
|------------|------|---------|
| **Priority** | Single select | High, Medium, Low |
| **Project** | Single select | Project Alpha, Project Beta, etc. |
| **Type** | Single select | Bug, Feature, Documentation, Infrastructure |
| **Effort** | Single select | XS, S, M, L, XL |
| **Status** | Status | Backlog, Planned, In Progress, Done |

### 3. Create Issue Templates

Create templates in `.github/ISSUE_TEMPLATE/` for consistency:

#### Bug Report Template
```yaml
name: Bug Report
about: Report a bug or issue
title: '[BUG] '
labels: bug
assignees: ''
```

#### Feature Request Template
```yaml
name: Feature Request
about: Suggest a new feature
title: '[FEATURE] '
labels: feature
assignees: ''
```

## 📊 Board Views

### Kanban View
Perfect for daily workflow management. Drag and drop issues between columns.

**Best for:** Sprint planning, active development

### Table View
Spreadsheet-like view with all custom fields visible. Great for filtering and sorting.

**Best for:** Backlog grooming, prioritization

### Roadmap View
Timeline-based view showing when issues are planned and completed.

**Best for:** Release planning, stakeholder communication

## 🔗 Integration with Documentation

### Linking Issues to Docs

Reference GitHub issues directly in your documentation:

```markdown
See [Issue #123](https://github.com/your-username/repo/issues/123) for implementation details.
```

### Embedding Project Boards

You can link to your GitHub Projects from documentation pages:

```markdown
## 📋 Project Roadmap

View the full roadmap: [Project Alpha Board](https://github.com/users/your-username/projects/1)
```

### Roadmap Page Example

Create a dedicated roadmap page in your project docs:

```markdown
---
title: Roadmap
---

# Project Roadmap

## 🎯 Current Sprint

<iframe 
  src="https://github.com/users/your-username/projects/1/views/1" 
  width="100%" 
  height="600px"
  frameborder="0"
></iframe>

[View Full Board →](https://github.com/users/your-username/projects/1)
```

## 🏷️ Labels Best Practices

### Recommended Label Structure

| Category | Labels | Color |
|----------|--------|-------|
| **Type** | `bug`, `feature`, `docs`, `infrastructure` | Red, Blue, Green, Purple |
| **Priority** | `priority: high`, `priority: medium`, `priority: low` | Red, Yellow, Gray |
| **Status** | `status: blocked`, `status: needs-review` | Orange, Pink |
| **Project** | `project: alpha`, `project: beta` | Custom colors |

### Label Usage

```markdown
- Use `bug` for defects and issues
- Use `feature` for new functionality
- Use `docs` for documentation updates
- Use `priority: high` for urgent items
```

## 🤖 Automation

### Auto-Add to Project

Set up automation to automatically add new issues to your project:

1. Go to Project Settings
2. Click **Workflows**
3. Enable **Auto-add to project**
4. Configure filters (e.g., all issues from specific repos)

### Auto-Archive Completed Items

Automatically archive issues when moved to "Done":

1. Go to Workflows
2. Enable **Auto-archive items**
3. Set trigger: Status changed to "Done"

### Status Sync with PRs

Automatically update issue status based on PR state:

- PR opened → Move to "In Review"
- PR merged → Move to "Done"

## 📈 Workflow Examples

### Feature Development Workflow

```mermaid
graph LR
    A[Backlog] --> B[To Do]
    B --> C[In Progress]
    C --> D[In Review]
    D --> E[Done]
    D -.->|Changes Requested| C
```

1. **Backlog** - Ideas and future features
2. **To Do** - Prioritized and ready to start
3. **In Progress** - Actively being worked on
4. **In Review** - PR submitted, awaiting review
5. **Done** - Merged and deployed

### Bug Triage Workflow

```mermaid
graph LR
    A[New Bug] --> B{Severity?}
    B -->|High| C[To Do]
    B -->|Medium| D[Backlog]
    B -->|Low| D
    C --> E[In Progress]
    E --> F[Done]
```

## 💡 Tips & Tricks

### 1. Use Milestones for Releases
Group issues by release version using GitHub Milestones.

### 2. Link Related Issues
Use keywords in issue descriptions:
- `Closes #123` - Auto-closes issue when PR merges
- `Related to #456` - Creates reference link

### 3. Use Task Lists in Issues
Break down large features:

```markdown
## Implementation Tasks
- [ ] Design database schema
- [ ] Create API endpoints
- [ ] Write tests
- [ ] Update documentation
```

### 4. Filter and Save Views
Create custom filtered views for:
- Your assigned issues
- High-priority bugs
- Current sprint items
- Specific project issues

### 5. Use Draft Issues
Create draft issues for ideas before fully fleshing them out.

## 📚 Resources

- [GitHub Projects Documentation](https://docs.github.com/en/issues/planning-and-tracking-with-projects)
- [GitHub Issues Guide](https://guides.github.com/features/issues/)
- [Markdown Guide](https://guides.github.com/features/mastering-markdown/)

## 🎓 Next Steps

1. [Create your first GitHub Project](https://github.com/new/project)
2. Set up issue templates in your repository
3. Create custom fields for your workflow
4. Link your project board in your documentation
5. Start tracking your first feature or bug!

---

**Need help?** Open an issue in the [content-management repository](https://github.com/your-github-username/content-management/issues).
