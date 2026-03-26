import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Home from '../pages/Home';
import Appointment from '../pages/Appointment';
import Services from '../pages/Services';
import Profile from '../pages/Profile';
import MainLayout from '../layout/MainLayout';
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminAppointments from '../pages/admin/AdminAppointments';
import AdminLayout from '../layout/AdminLayout';

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="services" element={<Services />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="appointments" element={<AdminAppointments />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRouter;
