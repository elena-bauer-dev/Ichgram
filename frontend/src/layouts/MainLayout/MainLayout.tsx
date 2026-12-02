import { Outlet, useNavigate } from 'react-router-dom';
import styles from './MainLayout.module.scss';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';
import NotificationPanel from '../../pages/Home/NotificationPanel/NotificationPanel';
import SearchPanel from '../../pages/Home/SearchPanel/SearchPanel';
import CreatePostModal from '../../components/CreatePostModal/CreatePostModal';
import { useState } from 'react';

export default function MainLayout() {
  const navigate = useNavigate();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  const handleSearchClick = () => {
    setIsSearchOpen((prev) => !prev);
    setIsNotificationsOpen(false);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  const handleNotificationClick = () => {
    setIsNotificationsOpen((prev) => !prev);
    setIsSearchOpen(false);
  };

  const closeNotifications = () => {
    setIsNotificationsOpen(false);
  };

  const handleCreateClick = () => {
    setIsCreatePostOpen(true);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <Sidebar
          onSearchClick={handleSearchClick}
          onNotificationClick={handleNotificationClick}
          onCreateClick={handleCreateClick}
          onLogoutClick={handleLogout}
        />
      </aside>

      <div className={styles.mainContent}>
        <main className={styles.content}>
          <Outlet />
        </main>

        <Footer />
      </div>

      {isSearchOpen && <SearchPanel onClose={closeSearch} />}

      {isNotificationsOpen && (
        <>
          <div
            className={styles.notificationOverlay}
            onClick={closeNotifications}
          />

          <NotificationPanel onClose={closeNotifications} />
        </>
      )}

      {isCreatePostOpen && (
        <CreatePostModal onClose={() => setIsCreatePostOpen(false)} />
      )}
    </div>
  );
}
