# Quick Start Guide

Get your documentation site up and running in minutes!

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Adding Your First Page

1. Create a new Markdown file in the `content/` directory:
   ```bash
   touch content/my-first-page.md
   ```

2. Add content with front matter:
   ```markdown
   ---
   title: My First Page
   category: Get started
   description: This is my first documentation page
   ---

   # Welcome!

   This is your first documentation page. You can write in **Markdown**!

   ## Features

   - Easy to use
   - Beautiful design
   - Fully customizable
   ```

3. Add it to navigation in `lib/navigation.ts`:
   ```typescript
   {
     label: 'My First Page',
     href: '/my-first-page'
   }
   ```

4. Visit `http://localhost:3000/my-first-page` to see your page!

## File Types Supported

### Markdown (.md)
Standard Markdown files with front matter support.

### MDX (.mdx)
Markdown with JSX support for interactive components.

### JSON (.json)
Structured content files, perfect for API documentation.

## Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
  }
}
```

### Update Navigation
Edit `lib/navigation.ts` to customize your sidebar navigation.

### Modify Header/Footer
Edit `components/Header.tsx` and `components/Footer.tsx`.

## Building for Production

```bash
npm run build
npm start
```

## Next Steps

- Add more content pages
- Customize the theme
- Set up search functionality
- Deploy to Vercel, Netlify, or your preferred hosting

Happy documenting! 🚀

