import styles from './Footer.module.scss';

const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Search', href: '/search' },
  { label: 'Explore', href: '/explore' },
  { label: 'Messages', href: '/messages' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Create', href: '/create' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav className={styles.footerNavigation}>
        {footerLinks.map((link) => (
          <a
            key={link.label}
            className={styles.footerLink}
            href={link.href}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <p className={styles.copyright}>© 2024 ICHgram</p>
    </footer>
  );
}
