import { Routes, Route } from 'react-router-dom';
import AuthInitializer from './components/AuthInitializer/AuthInitializer';
import SocketInitializer from './features/SocketInitializer';
import MainLayout from './layouts/MainLayout/MainLayout';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import ResetPassword from './pages/ResetPassword/ResetPassword';
import Home from './pages/Home/Home';
import Explore from './pages/Explore/Explore';
import Messages from './pages/Messages/Messages';
import Profile from './pages/Profile/Profile';
import EditProfile from './pages/EditProfile/EditProfile';
import NotFound from './pages/NotFound/NotFound';
import AnotherProfile from './pages/AnotherProfile/AnotherProfile';

export default function App() {
  return (
    <AuthInitializer>
      <SocketInitializer>
        <Routes>
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/register"
            element={<Register />}
          />
          <Route
            path="/reset"
            element={<ResetPassword />}
          />

          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={<Home />}
            />
            <Route
              path="/explore"
              element={<Explore />}
            />
            <Route
              path="/messages"
              element={<Messages />}
            />
            <Route
              path="/profile"
              element={<Profile />}
            />
            <Route
              path="/profile/nikita"
              element={<AnotherProfile />}
            />
            <Route
              path="/accounts/edit"
              element={<EditProfile />}
            />
            <Route
              path="*"
              element={<NotFound />}
            />
          </Route>
        </Routes>
      </SocketInitializer>
    </AuthInitializer>
  );
}
