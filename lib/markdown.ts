import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface MarkdownFile {
  slug: string;
  content: string;
  frontMatter: {
    title?: string;
    description?: string;
    [key: string]: any;
  };
}

const contentDirectory = path.join(process.cwd(), 'content');

export function getAllMarkdownFiles(): string[] {
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const files: string[] = [];
  
  function walkDir(dir: string) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        walkDir(fullPath);
      } else if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) {
        files.push(fullPath);
      }
    }
  }
  
  walkDir(contentDirectory);
  return files;
}

export function getMarkdownFile(slug: string): MarkdownFile | null {
  const possibleExtensions = ['.md', '.mdx'];
  const possiblePaths = [
    path.join(contentDirectory, `${slug}.md`),
    path.join(contentDirectory, `${slug}.mdx`),
    path.join(contentDirectory, slug, 'index.md'),
    path.join(contentDirectory, slug, 'index.mdx'),
  ];

  for (const filePath of possiblePaths) {
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);
      
      return {
        slug,
        content,
        frontMatter: data,
      };
    }
  }

  return null;
}

export function getAllSlugs(): string[] {
  const files = getAllMarkdownFiles();
  const contentPath = path.join(process.cwd(), 'content');
  
  return files.map((file) => {
    const relativePath = path.relative(contentPath, file);
    const slug = relativePath
      .replace(/\.(md|mdx)$/, '')
      .replace(/\/index$/, '')
      .replace(/\\/g, '/');
    return slug;
  });
}

