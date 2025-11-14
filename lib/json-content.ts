import fs from 'fs';
import path from 'path';

export interface JSONContent {
  slug: string;
  data: Record<string, any>;
}

const contentDirectory = path.join(process.cwd(), 'content');

export function getAllJSONFiles(): string[] {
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
      } else if (entry.isFile() && entry.name.endsWith('.json')) {
        files.push(fullPath);
      }
    }
  }
  
  walkDir(contentDirectory);
  return files;
}

export function getJSONFile(slug: string): JSONContent | null {
  const possiblePaths = [
    path.join(contentDirectory, `${slug}.json`),
    path.join(contentDirectory, slug, 'index.json'),
  ];

  for (const filePath of possiblePaths) {
    if (fs.existsSync(filePath)) {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const data = JSON.parse(fileContents);
      
      return {
        slug,
        data,
      };
    }
  }

  return null;
}

