import MainLayout from '@/components/MainLayout';
import { getNavigation } from '@/lib/navigation';
import Link from 'next/link';
import { Rocket, Terminal } from 'lucide-react';

export default function HomePage() {
  const navigation = getNavigation();

  return (
    <MainLayout>
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-16">
        <div className="max-w-4xl w-full text-center">
          <h1 className="text-6xl font-bold text-text-primary dark:text-text-primary text-text-dark-primary mb-6">
            Documentation
          </h1>
          <p className="text-xl text-text-secondary dark:text-text-secondary text-text-dark-secondary mb-12 max-w-2xl mx-auto">
            Meet the next generation of documentation. AI-native, beautiful
            out-of-the-box, and built for developers and teams.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Link
              href="/quickstart"
              className="group bg-background-secondary dark:bg-background-secondary bg-background-light-secondary border border-border dark:border-border border-border-light rounded-lg p-6 hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-colors">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-text-primary text-text-dark-primary mb-2">
                Quickstart
              </h3>
              <p className="text-text-secondary dark:text-text-secondary text-text-dark-secondary">
                Deploy your first docs site in minutes with our step-by-step
                guide
              </p>
            </Link>

            <Link
              href="/cli-installation"
              className="group bg-background-secondary dark:bg-background-secondary bg-background-light-secondary border border-border dark:border-border border-border-light rounded-lg p-6 hover:border-primary transition-colors"
            >
              <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-lg border border-primary/20 group-hover:border-primary/40 transition-colors">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-text-primary text-text-dark-primary mb-2">
                CLI installation
              </h3>
              <p className="text-text-secondary dark:text-text-secondary text-text-dark-secondary">
                Install the CLI to preview and develop your docs locally
              </p>
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

