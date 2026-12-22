'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';
import { useAuth } from '@/lib/store/authStore';
import { logout } from '@/lib/api/clientApi';
import { useRouter } from 'next/navigation';

export interface NavItem {
  label: string;
  href: string;
}

const DEFAULT_DESKTOP_NAV_ITEMS: NavItem[] = [
  { label: 'Головна', href: '/' },
  { label: 'Статті', href: '/articles' },
  { label: 'Щоденці', href: '/autors' },
];

const DEFAULT_MOBILE_NAV_ITEMS: NavItem[] = [
  { label: 'Головна', href: '/' },
  { label: 'Статті', href: '/articles' },
  { label: 'Щоденці', href: '/autors' },
];

export interface HeaderProps {
  navItems?: NavItem[];
  mobileNavItems?: NavItem[];
  profileHref?: string;
  publishStoryHref?: string;
  publishArticleHref?: string;
  loginHref?: string;
  registerHref?: string;
  articleHref?: string;
  autorsHref?: string;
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

function BurgerIcon() {
  return (
    <svg
      className={styles.menuIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className={styles.menuIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg
      className={styles.logoutIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export function Header({
  navItems = DEFAULT_DESKTOP_NAV_ITEMS,
  mobileNavItems = DEFAULT_MOBILE_NAV_ITEMS,
  profileHref = '/profile',
  publishStoryHref = '/stories/new',
  publishArticleHref = '/articles/new',
  loginHref = '/auth/login',
  registerHref = '/auth/register',
  articleHref = '/articles',
  autorsHref = '/autors',
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, clearIsAuthenticated } = useAuth();
  const userName = user?.username || "Ім'я";
  const userAvatarUrl = user?.avatar || '';

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const router = useRouter();
  const handleLogout = () => {
    closeMenu();
    clearIsAuthenticated();
    logout();
    router.push(loginHref);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1440) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const userInitial = userName.trim().charAt(0).toUpperCase() || 'І';

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo} onClick={closeMenu}>
            <BookmarkLogoIcon />
            <span className={styles.logoText}>Щоденці</span>
          </Link>

          <div className={styles.desktopRight}>
            <nav className={styles.desktopNav} aria-label="Головна навігація">
              <ul className={styles.navList}>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.navLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                {isAuthenticated && (
                  <li>
                    <Link href={profileHref} className={styles.navLink}>
                      Мій Профіль
                    </Link>
                  </li>
                )}
              </ul>
            </nav>

            {isAuthenticated ? (
              <div className={styles.authUserBlock}>
                <Link href={publishArticleHref} className={styles.primaryBtn}>
                  Опублікувати статтю
                </Link>

                <div className={styles.userGroup}>
                  <Link href={profileHref} className={styles.userInfo}>
                    {userAvatarUrl ? (
                      <img
                        src={userAvatarUrl}
                        alt={userName}
                        className={styles.avatarImg}
                      />
                    ) : (
                      <span
                        className={styles.avatarFallback}
                        aria-hidden="true"
                      >
                        {userInitial}
                      </span>
                    )}
                    <span className={styles.userName}>{userName}</span>
                  </Link>

                  <span className={styles.userDivider} aria-hidden="true" />

                  <button
                    type="button"
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                    aria-label="Вийти з акаунта"
                  >
                    <LogoutIcon />
                  </button>
                </div>
              </div>
            ) : (
              <div className={styles.authActions}>
                <Link href={loginHref} className={styles.secondaryBtn}>
                  Вхід
                </Link>
                <Link href={registerHref} className={styles.primaryBtn}>
                  Реєстрація
                </Link>
              </div>
            )}
          </div>

          <div className={styles.mobileControls}>
            <Link href={publishStoryHref} className={styles.tabletPublishBtn}>
              Опублікувати історію
            </Link>

            <button
              type="button"
              className={styles.burgerBtn}
              onClick={openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="header-mobile-modal"
              aria-label="Відкрити меню"
            >
              <BurgerIcon />
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={closeMenu}
          role="presentation"
        >
          <div
            id="header-mobile-modal"
            className={styles.modalPanel}
            role="dialog"
            aria-modal="true"
            aria-label="Меню навігації"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalTopBar}>
              <Link href="/" className={styles.logo} onClick={closeMenu}>
                <BookmarkLogoIcon />
                <span className={styles.logoText}>Щоденці</span>
              </Link>

              <button
                type="button"
                className={styles.closeBtn}
                onClick={closeMenu}
                aria-label="Закрити меню"
              >
                <CloseIcon />
              </button>
            </div>

            <div className={styles.modalBody}>
              <nav aria-label="Мобільна навігація">
                <ul className={styles.modalNavList}>
                  {mobileNavItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={styles.modalNavLink}
                        onClick={closeMenu}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  {isAuthenticated && (
                    <li>
                      <Link
                        href={profileHref}
                        className={styles.modalNavLink}
                        onClick={closeMenu}
                      >
                        Мій Профіль
                      </Link>
                    </li>
                  )}
                </ul>
              </nav>

              {isAuthenticated ? (
                <div className={styles.modalAuthBlock}>
                  <Link
                    href={publishArticleHref}
                    className={`${styles.primaryBtn} ${styles.modalFullBtn}`}
                    onClick={closeMenu}
                  >
                    Опублікувати статтю
                  </Link>

                  <div className={styles.modalUserRow}>
                    <Link
                      href={profileHref}
                      className={styles.userInfo}
                      onClick={closeMenu}
                    >
                      {userAvatarUrl ? (
                        <img
                          src={userAvatarUrl}
                          alt={userName}
                          className={styles.avatarImg}
                        />
                      ) : (
                        <span
                          className={styles.avatarFallback}
                          aria-hidden="true"
                        >
                          {userInitial}
                        </span>
                      )}
                      <span className={styles.userName}>{userName}</span>
                    </Link>

                    <span className={styles.userDivider} aria-hidden="true" />

                    <button
                      type="button"
                      className={styles.logoutBtn}
                      onClick={handleLogout}
                      aria-label="Вийти з акаунта"
                    >
                      <LogoutIcon />
                    </button>
                  </div>
                </div>
              ) : (
                <div className={styles.modalGuestActions}>
                  <Link
                    href={loginHref}
                    className={`${styles.secondaryBtn} ${styles.modalFullBtn}`}
                    onClick={closeMenu}
                  >
                    Вхід
                  </Link>
                  <Link
                    href={registerHref}
                    className={`${styles.primaryBtn} ${styles.modalFullBtn}`}
                    onClick={closeMenu}
                  >
                    Реєстрація
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
