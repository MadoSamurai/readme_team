import Link from 'next/link';
import styles from './Footer.module.css';

export interface FooterNavItem {
  label: string;
  href: string;
}

export interface FooterSocialItem {
  name: 'facebook' | 'instagram' | 'x' | 'youtube';
  label: string;
  href: string;
}

const DEFAULT_NAV_ITEMS: FooterNavItem[] = [
  { label: 'Головна', href: '/' },
  { label: 'Статті', href: '/articles' },
  { label: 'Щоденці', href: '/autors' },
];

const DEFAULT_SOCIAL_ITEMS: FooterSocialItem[] = [
  { name: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
  { name: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { name: 'x', label: 'X', href: 'https://x.com' },
  { name: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
];

export interface FooterProps {
  navItems?: FooterNavItem[];
  socialItems?: FooterSocialItem[];
  copyrightText?: string;
}

function BookmarkLogoIcon() {
  return (
    <svg
      className={styles.logoIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16l-6-4-6 4V4z" />
    </svg>
  );
}

function SocialIcon({ name }: { name: FooterSocialItem['name'] }) {
  switch (name) {
    case 'facebook':
      return (
        <svg
          className={styles.socialIcon}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          className={styles.socialIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="17.5"
            cy="6.5"
            r="0.75"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );
    case 'x':
      return (
        <svg
          className={styles.socialIcon}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          className={styles.socialIcon}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}

export default function Footer({
  navItems = DEFAULT_NAV_ITEMS,
  socialItems = DEFAULT_SOCIAL_ITEMS,
  copyrightText = '© 2027 Щоденці. Усі права захищені.',
}: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <Link href="/" className={styles.logo}>
            <BookmarkLogoIcon />
            <span className={styles.logoText}>Щоденці</span>
          </Link>

          <ul className={styles.socials} aria-label="Соціальні мережі">
            {socialItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  <SocialIcon name={item.name} />
                </a>
              </li>
            ))}
          </ul>

          <nav className={styles.nav} aria-label="Навігація у футері">
            <ul className={styles.navList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.divider} role="separator" />

        <p className={styles.copyright}>{copyrightText}</p>
      </div>
    </footer>
  );
}
