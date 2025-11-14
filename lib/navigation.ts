export interface NavItem {
  label: string;
  href: string;
}

export interface NavSection {
  id: string;
  title: string;
  items: NavItem[];
}

export function getNavigation(): NavSection[] {
  return [
    {
      id: 'get-started',
      title: 'Get started',
      items: [
        { label: 'Introduction', href: '/' },
        { label: 'Quickstart', href: '/quickstart' },
        { label: 'CLI installation', href: '/cli-installation' },
        { label: 'Visual editor', href: '/visual-editor' },
        { label: 'AI-native', href: '/ai-native' },
        { label: 'Migrations', href: '/migrations' },
      ],
    },
    {
      id: 'organize',
      title: 'Organize',
      items: [
        { label: 'Global settings', href: '/global-settings' },
        { label: 'Navigation', href: '/navigation' },
        { label: 'Pages', href: '/pages' },
        { label: 'Hidden pages', href: '/hidden-pages' },
      ],
    },
    {
      id: 'customize',
      title: 'Customize',
      items: [
        { label: 'Custom domain', href: '/custom-domain' },
        { label: 'Themes', href: '/themes' },
        { label: 'Fonts', href: '/fonts' },
        { label: 'Custom scripts', href: '/custom-scripts' },
      ],
    },
  ];
}

