/**
 * Company-level configuration.
 * Contact details and social profiles are intentionally empty until confirmed by the company:
 * the UI shows a neutral "to be published" state instead of invented data.
 */
export interface SocialLink {
  id: 'facebook' | 'instagram' | 'linkedin' | 'youtube';
  label: string;
  url: string | null;
}

export interface SiteConfig {
  name: string;
  contact: {
    phone: string | null;
    email: string | null;
    address: string | null;
  };
  social: readonly SocialLink[];
}

export const SITE: SiteConfig = {
  name: 'ABC Construction',
  contact: {
    phone: null,
    email: null,
    address: null,
  },
  social: [
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'linkedin', label: 'LinkedIn', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
  ],
};

export interface NavItem {
  path: string;
  labelKey: string;
  exact: boolean;
}

export const MAIN_NAV: readonly NavItem[] = [
  { path: '/', labelKey: 'nav.home', exact: true },
  { path: '/about', labelKey: 'nav.about', exact: false },
  { path: '/services', labelKey: 'nav.services', exact: false },
  { path: '/projects', labelKey: 'nav.projects', exact: false },
  { path: '/news', labelKey: 'nav.news', exact: false },
  { path: '/contact', labelKey: 'nav.contact', exact: false },
];
