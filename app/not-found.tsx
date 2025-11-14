import Link from 'next/link';
import MainLayout from '@/components/MainLayout';

export default function NotFound() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h1 className="text-6xl font-bold text-text-primary mb-4">404</h1>
        <p className="text-xl text-text-secondary mb-8">
          Page not found
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-primary text-black rounded-lg font-medium hover:bg-primary-dark transition-colors"
        >
          Go back home
        </Link>
      </div>
    </MainLayout>
  );
}

