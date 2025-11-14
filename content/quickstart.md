---
title: Quickstart
category: Get started
description: Deploy your documentation site and make your first changes.
---

This quickstart guide shows you how to set up and deploy your documentation site in minutes. After completing this guide, you will have a live documentation site ready to customize and expand.

> **Prerequisites:** Before you begin, create an account and complete onboarding.

## Getting started

After you complete the onboarding process, your documentation site automatically deploys to a unique URL with this format:

```
https://<your-project-name>.docuforge.app
```

Find your URL on the Overview page or your dashboard.

## Install the GitHub App

To connect your documentation to your GitHub repository, you need to install the GitHub App.

1. Navigate to your project settings
2. Click on "Connect GitHub"
3. Authorize the GitHub App
4. Select the repository you want to connect

## Authorize your GitHub account

After installing the GitHub App, you need to authorize your GitHub account to allow the app to access your repositories.

## Editing workflows

You can edit your documentation using two different workflows:

### Code-based workflow

This workflow is recommended for developers who prefer to work with code and version control.

#### Install the CLI

```bash
npm install -g docuforge
```

#### Create a new project

```bash
docuforge init
```

This command will create a new documentation project in your current directory.

#### Edit the documentation

Open the `content` directory and start editing your markdown files. You can use any text editor or IDE.

#### Preview the changes

```bash
docuforge dev
```

This will start a local development server where you can preview your changes.

#### Push the changes

Once you're happy with your changes, commit and push them to your repository:

```bash
git add .
git commit -m "Update documentation"
git push
```

### Web editor workflow

This workflow is perfect for non-technical users or quick edits.

#### Access the web editor

1. Navigate to your documentation site
2. Click on the "Edit" button in the top right corner
3. You'll be redirected to the web editor

#### Edit the documentation

Use the visual editor to make changes to your documentation. The editor supports:

- Rich text formatting
- Code blocks
- Images
- Links
- Tables

#### Publish your changes

Click the "Publish" button to save and deploy your changes.

## Adding a custom domain

You can add a custom domain to your documentation site:

1. Go to your project settings
2. Navigate to "Custom Domain"
3. Enter your domain name
4. Follow the DNS configuration instructions

## Next steps

Now that you have your documentation site set up, you can:

- Customize the theme and colors
- Add more pages and content
- Configure navigation
- Set up search functionality
- Add custom scripts

## Troubleshooting

If you encounter any issues:

1. Check the documentation logs
2. Verify your GitHub connection
3. Ensure your repository has the correct structure
4. Contact support if the issue persists

