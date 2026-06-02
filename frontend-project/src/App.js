import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './services/AuthContext';
import Sidebar from './components/Sidebar';
import CarForm from './components/CarForm';
import ParkingSlotForm from './components/ParkingSlotForm';
import ParkingRecordForm from './components/ParkingRecordForm';
import PaymentForm from './components/PaymentForm';
import Reports from './components/Reports';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ProfilePage from './components/ProfilePage';
import ForgotPasswordPage from './components/ForgotPasswordPage';

const Layout = ({ children }) => (
  <div className="flex min-h-screen bg-darkGrey-950">
    <Sidebar />
    <main className="flex-1 overflow-auto">
      {children}
    </main>
  </div>
);

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to="/cars" replace /> : children;
};

function AppContent() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
      <Route path="/profile" element={<PrivateRoute><Layout><ProfilePage /></Layout></PrivateRoute>} />
      <Route path="/cars" element={<PrivateRoute><Layout><CarForm /></Layout></PrivateRoute>} />
      <Route path="/slots" element={<PrivateRoute><Layout><ParkingSlotForm /></Layout></PrivateRoute>} />
      <Route path="/records" element={<PrivateRoute><Layout><ParkingRecordForm /></Layout></PrivateRoute>} />
      <Route path="/payments" element={<PrivateRoute><Layout><PaymentForm /></Layout></PrivateRoute>} />
      <Route path="/reports" element={<PrivateRoute><Layout><Reports /></Layout></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/cars" replace />} />
      <Route path="*" element={<Navigate to="/cars" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;