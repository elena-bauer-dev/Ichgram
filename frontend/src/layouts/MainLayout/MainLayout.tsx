import { Outlet } from 'react-router-dom';
import styles from './MainLayout.module.scss';
import Sidebar from '../../components/Sidebar/Sidebar';
import Footer from '../../components/Footer/Footer';

export default function MainLayout() {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>

      <div className={styles.mainContent}>
        <main className={styles.content}>
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
