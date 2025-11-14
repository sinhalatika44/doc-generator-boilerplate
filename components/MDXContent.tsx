'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import { extractTOC } from '@/lib/toc';
import TableOfContents from './TableOfContents';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface MDXContentProps {
  content: string;
  frontMatter?: Record<string, any>;
}

export default function MDXContent({ content, frontMatter }: MDXContentProps) {
  const toc = extractTOC(content);

  return (
    <div className="flex gap-8">
      <article className="flex-1 prose prose-invert max-w-none">
        {frontMatter?.title && (
          <div className="mb-8">
            {frontMatter.category && (
              <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-4">
                {frontMatter.category}
              </span>
            )}
            <h1 className="text-4xl font-bold text-text-primary mb-4">
              {frontMatter.title}
            </h1>
            {frontMatter.description && (
              <p className="text-xl text-text-secondary mb-6">
                {frontMatter.description}
              </p>
            )}
          </div>
        )}
        <ReactMarkdown
          remarkPlugins={[remarkGfm, remarkBreaks]}
          components={{
            code({ node, inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
            h1: ({ node, children, ...props }: any) => {
              const text = String(children);
              const id = text
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');
              return <h1 id={id} {...props}>{children}</h1>;
            },
            h2: ({ node, children, ...props }: any) => {
              const text = String(children);
              const id = text
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');
              return <h2 id={id} {...props}>{children}</h2>;
            },
            h3: ({ node, children, ...props }: any) => {
              const text = String(children);
              const id = text
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');
              return <h3 id={id} {...props}>{children}</h3>;
            },
            h4: ({ node, children, ...props }: any) => {
              const text = String(children);
              const id = text
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-');
              return <h4 id={id} {...props}>{children}</h4>;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
      <TableOfContents items={toc} />
    </div>
  );
}

