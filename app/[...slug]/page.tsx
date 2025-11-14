import { notFound } from 'next/navigation';
import { getMarkdownFile, getAllSlugs } from '@/lib/markdown';
import { getJSONFile } from '@/lib/json-content';
import MainLayout from '@/components/MainLayout';
import MDXContent from '@/components/MDXContent';
import JSONContent from '@/components/JSONContent';

interface PageProps {
  params: {
    slug: string[];
  };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({
    slug: slug.split('/'),
  }));
}

export default async function DocumentationPage({ params }: PageProps) {
  const slug = params.slug.join('/');
  const markdownFile = getMarkdownFile(slug);
  const jsonFile = getJSONFile(slug);

  if (markdownFile) {
    return (
      <MainLayout>
        <MDXContent content={markdownFile.content} frontMatter={markdownFile.frontMatter} />
      </MainLayout>
    );
  }

  if (jsonFile) {
    return (
      <MainLayout>
        <JSONContent data={jsonFile.data} />
      </MainLayout>
    );
  }

  notFound();
}

