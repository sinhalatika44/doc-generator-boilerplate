import Link from 'next/link';
import { Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    explore: [
      { label: 'Startups', href: '#' },
      { label: 'Enterprise', href: '#' },
      { label: 'Switch', href: '#' },
    ],
    resources: [
      { label: 'Customers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Contact support', href: '#' },
      { label: 'Feature Requests', href: '#' },
      { label: 'Status', href: '#' },
    ],
    company: [
      { label: 'Careers', href: '#' },
      { label: 'Wall of Love', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Security', href: '#' },
    ],
  };

  return (
    <footer className="bg-background dark:bg-background bg-background-light border-t border-border dark:border-border border-border-light mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-text-primary dark:text-text-primary text-text-dark-primary font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-text-primary dark:text-text-primary text-text-dark-primary font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-text-primary dark:text-text-primary text-text-dark-primary font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-text-primary dark:text-text-primary text-text-dark-primary font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 pt-8 border-t border-border dark:border-border border-border-light">
          <Link
            href="#"
            className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </Link>
          <Link
            href="#"
            className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </Link>
          <Link
            href="#"
            className="text-text-secondary dark:text-text-secondary text-text-dark-secondary hover:text-text-primary dark:hover:text-text-primary hover:text-text-dark-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

