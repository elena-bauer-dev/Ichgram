import styles from './Sidebar.module.scss';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Home from '../../assets/icons/navigation/home.svg';
import Search from '../../assets/icons/navigation/search.svg';
import Explore from '../../assets/icons/navigation/explore.svg';
import Messages from '../../assets/icons/navigation/messages.svg';
import Notifications from '../../assets/icons/navigation/notifications.svg';
import Create from '../../assets/icons/navigation/create.svg';
import ICH from '../../assets/icons/navigation/ich-logo.svg';
import Logout from '../../assets/icons/navigation/logout.svg';

const navigationItems = [
  { label: 'Home', icon: Home, path: '/', active: true },
  { label: 'Search', icon: Search, path: '/search' },
  { label: 'Explore', icon: Explore, path: '/explore' },
  { label: 'Messages', icon: Messages, path: '/messages' },
  { label: 'Notifications', icon: Notifications, path: '/notifications' },
  { label: 'Create', icon: Create, path: '/create' },
];

type SidebarProps = {
  onSearchClick?: () => void;
  onNotificationClick?: () => void;
  onCreateClick?: () => void;
  onLogoutClick?: () => void;
};

export default function Sidebar({
  onSearchClick,
  onNotificationClick,
  onCreateClick,
  onLogoutClick,
}: SidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <img
          src={ICHGRAM}
          alt="ICHGRAM"
        />
      </div>

      <nav className={styles.navigation}>
        <ul className={styles.navList}>
          {navigationItems.map((item) => (
            <li
              className={styles.navItem}
              key={item.label}
            >
              <a
                className={`${styles.navLink} ${
                  item.active ? styles.active : ''
                }`}
                href={item.path}
                onClick={(event) => {
                  if (item.label === 'Notifications') {
                    event.preventDefault();
                    onNotificationClick?.();
                  }

                  if (item.label === 'Create') {
                    event.preventDefault();
                    onCreateClick?.();
                  }
                  if (item.label === 'Search') {
                    event.preventDefault();
                    onSearchClick?.();
                  }
                }}
              >
                <span className={styles.navIcon}>
                  <img
                    src={item.icon}
                    alt=""
                  />
                </span>

                <span className={styles.navLabel}>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.profileSection}>
        <a
          href="/profile"
          className={styles.profileLink}
        >
          <img
            className={styles.profileAvatar}
            src={ICH}
            alt="Profile"
          />
          <span className={styles.profileLabel}>Profile</span>
        </a>
      </div>
      <div className={styles.logoutSection}>
        <button
          type="button"
          className={styles.logoutLink}
          onClick={onLogoutClick}
        >
          <span className={styles.navIcon}>
            <img
              src={Logout}
              alt=""
            />
          </span>

          <span className={styles.navLabel}>Log Out</span>
        </button>
      </div>
    </aside>
  );
}
