---
title: CLI installation
category: Get started
description: Install the CLI to preview and develop your docs locally.
---

The DocuForge CLI allows you to preview and develop your documentation locally before deploying.

## Installation

### Using npm

```bash
npm install -g docuforge
```

### Using yarn

```bash
yarn global add docuforge
```

### Using pnpm

```bash
pnpm add -g docuforge
```

## Verify installation

After installation, verify that the CLI is working:

```bash
docuforge --version
```

You should see the version number printed to the console.

## Basic commands

### Initialize a new project

```bash
docuforge init
```

This command creates a new documentation project in your current directory with the following structure:

```
my-docs/
├── content/
│   └── quickstart.md
├── mint.json
└── README.md
```

### Start development server

```bash
docuforge dev
```

This starts a local development server at `http://localhost:3000` where you can preview your documentation.

### Build for production

```bash
docuforge build
```

This creates an optimized production build of your documentation.

### Deploy

```bash
docuforge deploy
```

This deploys your documentation to your hosting platform.

## Configuration

The CLI reads configuration from `mint.json` or `docs.json` in your project root. Here's a basic example:

```json
{
  "$schema": "https://docuforge.com/docs.json",
  "name": "My Documentation",
  "theme": "mint",
  "colors": {
    "primary": "#00D9A5"
  },
  "navigation": [
    {
      "group": "Get started",
      "pages": ["quickstart", "cli-installation"]
    }
  ]
}
```

## Troubleshooting

### Command not found

If you get a "command not found" error, make sure:

1. Node.js is installed (version 14 or higher)
2. The global bin directory is in your PATH
3. You've restarted your terminal after installation

### Port already in use

If port 3000 is already in use, you can specify a different port:

```bash
docuforge dev --port 3001
```

### Build errors

If you encounter build errors:

1. Check your `mint.json` configuration
2. Verify all markdown files are valid
3. Check the console for specific error messages

