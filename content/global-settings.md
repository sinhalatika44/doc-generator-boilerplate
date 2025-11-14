---
title: Setting up your docs.json
category: Organize
description: Configure your documentation site with global settings.
---

To get started, you only need to specify `theme`, `name`, `colors.primary`, and `navigation`. Other fields are optional and you can add them as your documentation needs grow.

For the best editing experience, include the schema reference at the top of your `docs.json` file. This enables autocomplete, validation, and helpful tooltips in most code editors:

```json
{
  "$schema": "https://docuforge.com/docs.json",
  "theme": "mint",
  "name": "Your Docs",
  "colors": {
    "primary": "#ff0000"
  },
  "navigation": {
    // Your navigation structure
  },
  // The rest of your configuration
}
```

## Reference

This section contains the full reference for the `docs.json` file.

### Required fields

- **theme**: The theme to use for your documentation
- **name**: The name of your documentation site
- **colors.primary**: The primary color for your site
- **navigation**: The navigation structure

### Optional fields

- **description**: A description of your documentation
- **favicon**: Path to your favicon
- **logo**: Path to your logo
- **api**: API configuration
- **topbarLinks**: Links to show in the top bar
- **topbarCtaButton**: CTA button configuration
- **footerSocials**: Social media links
- **anchors**: Anchor link configuration
- **tabs**: Tab configuration
- **modeToggle**: Theme toggle configuration

## Customization

You can customize various aspects of your documentation:

### Colors

```json
{
  "colors": {
    "primary": "#00D9A5",
    "light": "#FFFFFF",
    "dark": "#0A0A0A"
  }
}
```

### Fonts

```json
{
  "fonts": {
    "heading": "Inter",
    "body": "Inter"
  }
}
```

### Logo

```json
{
  "logo": {
    "light": "/logo-light.svg",
    "dark": "/logo-dark.svg"
  }
}
```

## Structure

The navigation structure defines how your documentation is organized:

```json
{
  "navigation": [
    {
      "group": "Get started",
      "pages": [
        "introduction",
        "quickstart",
        "cli-installation"
      ]
    },
    {
      "group": "Guides",
      "pages": [
        "guides/getting-started",
        "guides/advanced-topics"
      ]
    }
  ]
}
```

## API Configurations

If you're documenting an API, you can configure API-specific settings:

```json
{
  "api": {
    "baseUrl": "https://api.example.com",
    "auth": {
      "method": "bearer"
    }
  }
}
```

## SEO and search

Configure SEO and search settings:

```json
{
  "seo": {
    "title": "My Documentation",
    "description": "Documentation for my project",
    "keywords": ["docs", "documentation", "api"]
  },
  "search": {
    "enabled": true,
    "provider": "algolia"
  }
}
```

## Integrations

Add integrations to enhance your documentation:

```json
{
  "integrations": {
    "analytics": {
      "provider": "google",
      "id": "UA-XXXXX-Y"
    },
    "feedback": {
      "enabled": true
    }
  }
}
```

## Errors

Common errors and how to fix them:

### Invalid JSON

Make sure your `docs.json` file is valid JSON. Use a JSON validator to check for syntax errors.

### Missing required fields

Ensure all required fields are present in your configuration.

### Invalid navigation

Check that all pages referenced in navigation exist in your content directory.

## Examples

See the examples directory for complete configuration examples.

