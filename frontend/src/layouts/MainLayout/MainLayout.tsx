import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import styles from './MainLayout.module.scss';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';
import NotificationPanel from '../../pages/Home/NotificationPanel/NotificationPanel';
import SearchPanel from '../../pages/Home/SearchPanel/SearchPanel';
import CreatePostModal from '../../components/CreatePostModal/CreatePostModal';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { clearNotifications } from '../../features/notifications/notificationsSlice';
import { clearMessages } from '../../features/messages/messagesSlice';

type Panel = 'search' | 'notifications' | 'create' | null;

export default function MainLayout() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  const [openPanel, setOpenPanel] = useState<Panel>(null);

  const togglePanel = (panel: Exclude<Panel, null>) => {
    setOpenPanel((prev) => (prev === panel ? null : panel));
  };

  const closePanel = () => setOpenPanel(null);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearNotifications());
    dispatch(clearMessages());
    navigate('/login');
  };

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <Sidebar
          openPanel={openPanel}
          onSearchClick={() => togglePanel('search')}
          onNotificationClick={() => togglePanel('notifications')}
          onCreateClick={() => togglePanel('create')}
          onLogoutClick={handleLogout}
          onNavigate={closePanel}
        />
      </aside>

      <div className={styles.mainContent}>
        <main className={styles.content}>
          <Outlet />
        </main>

        <Footer />
      </div>

      {openPanel === 'search' && <SearchPanel onClose={closePanel} />}

      {openPanel === 'notifications' && (
        <>
          <div
            className={styles.notificationOverlay}
            onClick={closePanel}
          />

          <NotificationPanel onClose={closePanel} />
        </>
      )}

      {openPanel === 'create' && <CreatePostModal onClose={closePanel} />}
    </div>
  );
}
