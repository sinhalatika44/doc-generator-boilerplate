# Documentation Generator

A beautiful, customizable documentation generator built with Next.js. Perfect for internal documentation, blogging, journaling, and note-taking.

## Features

- 🎨 **Beautiful Design** - Modern, dark-themed UI with customizable colors
- 📝 **Markdown Support** - Write documentation in Markdown (.md) or MDX (.mdx)
- 🔍 **Search** - Built-in search functionality (⌘K)
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile
- 🌓 **Theme Support** - Dark and light mode support
- 📑 **Table of Contents** - Automatic table of contents generation
- 🎯 **Code Highlighting** - Syntax highlighting for code blocks
- 🧭 **Navigation** - Flexible navigation structure
- ⚡ **Fast** - Built on Next.js 14 with App Router

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone git@github.com:sinhalatika44/doc-generator-boilerplate.git
cd documentation-generator
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
documentation-generator/
├── app/                    # Next.js app directory
│   ├── [...slug]/         # Dynamic routes for documentation pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Site header
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── Footer.tsx         # Site footer
│   ├── MainLayout.tsx     # Main layout wrapper
│   ├── MDXContent.tsx     # Markdown/MDX renderer
│   ├── TableOfContents.tsx # TOC component
│   └── ThemeProvider.tsx  # Theme provider
├── content/               # Documentation content (Markdown/MDX files)
│   ├── quickstart.md
│   ├── cli-installation.md
│   └── global-settings.md
├── lib/                   # Utility functions
│   ├── markdown.ts        # Markdown file processing
│   ├── navigation.ts      # Navigation configuration
│   └── toc.ts             # Table of contents extraction
└── public/                # Static assets
```

## Adding Content

### Markdown Files

Place your Markdown (`.md`) or MDX (`.mdx`) files in the `content/` directory. You can organize them in subdirectories.

### Front Matter

Add front matter to your Markdown files for metadata:

```markdown
---
title: Your Page Title
category: Get started
description: A brief description of the page
---

Your content here...
```

### Navigation

Edit `lib/navigation.ts` to configure your navigation structure:

```typescript
export function getNavigation(): NavSection[] {
  return [
    {
      id: 'get-started',
      title: 'Get started',
      items: [
        { label: 'Introduction', href: '/' },
        { label: 'Quickstart', href: '/quickstart' },
      ],
    },
  ];
}
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
colors: {
  primary: {
    DEFAULT: '#00D9A5',
    dark: '#00B894',
  },
  // ...
}
```

### Styling

Global styles are in `app/globals.css`. Component-specific styles use Tailwind CSS classes.

### Theme

The theme is managed by `next-themes`. You can customize theme behavior in `components/ThemeProvider.tsx`.

## Building for Production

```bash
npm run build
npm start
```

## Features in Detail

### Markdown Support

- Standard Markdown syntax
- GitHub Flavored Markdown (GFM)
- Code blocks with syntax highlighting
- Tables, lists, blockquotes
- Links and images

### Search

The search functionality (⌘K) is built into the sidebar. Currently, it's a UI placeholder - you can integrate with Algolia, Fuse.js, or your preferred search solution.

### Table of Contents

Automatically generated from headings in your Markdown content. Appears in the right sidebar on documentation pages.

### Code Highlighting

Uses `react-syntax-highlighter` with VS Code Dark Plus theme. Supports all major programming languages.

## Roadmap

- [ ] Full-text search implementation
- [ ] JSON file support for structured content
- [ ] Blog/journaling features
- [ ] Tag system
- [ ] RSS feed generation
- [ ] Analytics integration
- [ ] Custom domain support
- [ ] API documentation features

## Contributing

This project is designed to be open source and customizable. Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this for your own projects!

## Acknowledgments

Built with ❤️ for developers and teams who love beautiful documentation.
