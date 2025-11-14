export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function extractTOC(content: string): TOCItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const toc: TOCItem[] = [];
  const matches = content.matchAll(headingRegex);

  for (const match of matches) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    toc.push({ id, text, level });
  }

  return toc;
}

