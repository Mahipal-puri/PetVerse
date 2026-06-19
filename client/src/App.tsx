import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ChatbotWidget } from '@/components/ChatbotWidget';
import { RoleSwitcher } from '@/components/RoleSwitcher';
import { useAuth } from '@/store/authStore';
import { Welcome } from '@/pages/Welcome';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { PetListings } from '@/pages/PetListings';
import { PetDetails } from '@/pages/PetDetails';
import { AdoptionCenter } from '@/pages/AdoptionCenter';
import { GroomingServices } from '@/pages/GroomingServices';
import { VetAppointments } from '@/pages/VetAppointments';
import { VetProfile } from '@/pages/VetProfile';
import { Cart } from '@/pages/Cart';
import { Checkout } from '@/pages/Checkout';
import { Login } from '@/pages/Login';
import { Register } from '@/pages/Register';
import { ForgotPassword } from '@/pages/ForgotPassword';
import { Dashboard } from '@/pages/Dashboard';
import { Wishlist } from '@/pages/Wishlist';
import { FindPet } from '@/pages/FindPet';
import { OrderDetails } from '@/pages/OrderDetails';
import { Permissions } from '@/pages/Permissions';
import { CustomerJourney } from '@/pages/CustomerJourney';
import { NotFound } from '@/pages/NotFound';
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { ManagerDashboard } from '@/pages/admin/ManagerDashboard';
import { EmployeeDashboard } from '@/pages/admin/EmployeeDashboard';
import { VetPortal } from '@/pages/admin/VetPortal';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function MainApp() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public / customer */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/pets" element={<PetListings />} />
          <Route path="/pets/:id" element={<PetDetails />} />
          <Route path="/find-pet" element={<FindPet />} />
          <Route path="/adoption" element={<AdoptionCenter />} />
          <Route path="/grooming" element={<GroomingServices />} />
          <Route path="/vet" element={<VetAppointments />} />
          <Route path="/vet/:id" element={<VetProfile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders/:id" element={<OrderDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/permissions" element={<Permissions />} />
          <Route path="/journey" element={<CustomerJourney />} />

          {/* Role-specific portals */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/staff" element={<EmployeeDashboard />} />
          <Route path="/vet-portal" element={<VetPortal />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ChatbotWidget />
      <RoleSwitcher />
    </div>
  );
}

function AppGate() {
  const isLoggedIn = useAuth((s) => s.isLoggedIn);
  const location = useLocation();

  // Not logged in → force the Welcome screen for every route
  if (!isLoggedIn) {
    if (location.pathname === '/welcome') return <Welcome />;
    return <Navigate to="/welcome" replace />;
  }

  // Logged in but landed on /welcome → bounce them back home
  if (location.pathname === '/welcome') return <Navigate to="/" replace />;

  return <MainApp />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppGate />
    </BrowserRouter>
  );
}
