import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.scss';
import ICHGRAM from '../../assets/icons/decorative/ICHGRAM.png';
import Home from '../../assets/icons/navigation/home.svg';
import Search from '../../assets/icons/navigation/search.svg';
import Explore from '../../assets/icons/navigation/explore.svg';
import Messages from '../../assets/icons/navigation/messages.svg';
import Notifications from '../../assets/icons/navigation/notifications.svg';
import Create from '../../assets/icons/navigation/create.svg';
import Logout from '../../assets/icons/navigation/logout.svg';
import { useAppSelector } from '../../app/hooks';
import { getAvatar } from '../../utils/getAvatar';

const pageLinks = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Explore', icon: Explore, path: '/explore' },
  { label: 'Messages', icon: Messages, path: '/messages' },
];

type SidebarProps = {
  openPanel: 'search' | 'notifications' | 'create' | null;
  onSearchClick: () => void;
  onNotificationClick: () => void;
  onCreateClick: () => void;
  onLogoutClick: () => void;
  onNavigate: () => void;
};

export default function Sidebar({
  openPanel,
  onSearchClick,
  onNotificationClick,
  onCreateClick,
  onLogoutClick,
  onNavigate,
}: SidebarProps) {
  const user = useAppSelector((state) => state.auth.user);

  const pageClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.navLink} ${isActive && !openPanel ? styles.active : ''}`;

  const panelClass = (panel: SidebarProps['openPanel']) =>
    `${styles.navLink} ${openPanel === panel ? styles.active : ''}`;

  const renderContent = (icon: string, label: string) => (
    <>
      <span className={styles.navIcon}>
        <img
          src={icon}
          alt=""
        />
      </span>
      <span className={styles.navLabel}>{label}</span>
    </>
  );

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
          <li className={styles.navItem}>
            <NavLink
              to="/"
              end
              className={pageClass}
              onClick={onNavigate}
            >
              {renderContent(pageLinks[0].icon, pageLinks[0].label)}
            </NavLink>
          </li>

          <li className={styles.navItem}>
            <button
              type="button"
              className={panelClass('search')}
              onClick={onSearchClick}
            >
              {renderContent(Search, 'Search')}
            </button>
          </li>

          {pageLinks.slice(1).map((item) => (
            <li
              className={styles.navItem}
              key={item.label}
            >
              <NavLink
                to={item.path}
                className={pageClass}
                onClick={onNavigate}
              >
                {renderContent(item.icon, item.label)}
              </NavLink>
            </li>
          ))}

          <li className={styles.navItem}>
            <button
              type="button"
              className={panelClass('notifications')}
              onClick={onNotificationClick}
            >
              {renderContent(Notifications, 'Notifications')}
            </button>
          </li>

          <li className={styles.navItem}>
            <button
              type="button"
              className={panelClass('create')}
              onClick={onCreateClick}
            >
              {renderContent(Create, 'Create')}
            </button>
          </li>
        </ul>
      </nav>

      <div className={styles.profileSection}>
        <NavLink
          to={user ? `/profile/${user.username}` : '/login'}
          className={({ isActive }) =>
            `${styles.profileLink} ${isActive && !openPanel ? styles.active : ''}`
          }
          onClick={onNavigate}
        >
          <img
            className={styles.profileAvatar}
            src={getAvatar(user?.avatar)}
            alt="Profile"
          />
          <span className={styles.profileLabel}>Profile</span>
        </NavLink>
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
