import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Portal from './pages/Portal';
import SocialFeed from './pages/social/SocialFeed';
import PublicProfile from './pages/social/PublicProfile';
import DeliveryHome from './pages/delivery/DeliveryHome';
import EventsHome from './pages/events/EventsHome';
import TravelHome from './pages/travel/TravelHome';
import ServicesHome from './pages/services/ServicesHome';
import ShopHome from './pages/shop/ShopHome';
import Profile from './pages/Profile';
import Activity from './pages/Activity';
import Settings from './pages/Settings';

// Novas Páginas e Detalhes
import Search from './pages/Search';
import Notifications from './pages/Notifications';
import Cart from './pages/Cart';
import Favorites from './pages/Favorites';
import RestaurantDetails from './pages/delivery/RestaurantDetails';
import EventDetails from './pages/events/EventDetails';
import TravelDetails from './pages/travel/TravelDetails';
import ServiceDetails from './pages/services/ServiceDetails';
import ProductDetails from './pages/shop/ProductDetails';
import NotFound from './pages/NotFound';

// Páginas do Parceiro
import PartnerDashboard from './pages/partner/PartnerDashboard';
import PartnerOrders from './pages/partner/PartnerOrders';
import PartnerMenu from './pages/partner/PartnerMenu';
import PartnerEarnings from './pages/partner/PartnerEarnings';
import PartnerReviews from './pages/partner/PartnerReviews';
import PartnerMarketing from './pages/partner/PartnerMarketing';
import PartnerSchedule from './pages/partner/PartnerSchedule';
import PartnerChat from './pages/partner/PartnerChat';
import PartnerReports from './pages/partner/PartnerReports';
import SmartPricing from './pages/partner/SmartPricing';
import PartnerProfile from './pages/partner/PartnerProfile';


// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Context & Global Components
import { NotificationProvider } from './context/NotificationContext';
import { NotificationToasts } from './components/common/NotificationToasts';

function App() {
  return (
    <NotificationProvider>
      <BrowserRouter>
        <Routes>
          {/* Rotas de Autenticação */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Rotas da Aplicação */}
          <Route element={<AppShell />}>
            {/* Rotas Comuns / Cliente */}
            <Route path="/" element={<Portal />} />
            <Route path="/search" element={<Search />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/cart" element={<Cart />} />
            
            <Route path="/social" element={<SocialFeed />} />
            <Route path="/profile/:id" element={<PublicProfile />} />
            
            <Route path="/delivery" element={<DeliveryHome />} />
            <Route path="/delivery/:id" element={<RestaurantDetails />} />
            
            <Route path="/events" element={<EventsHome />} />
            <Route path="/events/:id" element={<EventDetails />} />
            
            <Route path="/travel" element={<TravelHome />} />
            <Route path="/travel/:id" element={<TravelDetails />} />

            <Route path="/services" element={<ServicesHome />} />
            <Route path="/services/:id" element={<ServiceDetails />} />

            <Route path="/shop" element={<ShopHome />} />
            <Route path="/shop/:id" element={<ProductDetails />} />
            
            <Route path="/profile" element={<Profile />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/settings" element={<Settings />} />

            {/* Rotas de Parceiro */}
            <Route path="/partner/dashboard" element={<PartnerDashboard />} />
            <Route path="/partner/orders" element={<PartnerOrders />} />
            <Route path="/partner/menu" element={<PartnerMenu />} />
            <Route path="/partner/finance" element={<PartnerEarnings />} />
            <Route path="/partner/reviews" element={<PartnerReviews />} />
            <Route path="/partner/marketing" element={<PartnerMarketing />} />
            <Route path="/partner/schedule" element={<PartnerSchedule />} />
            <Route path="/partner/chat" element={<PartnerChat />} />
            <Route path="/partner/reports" element={<PartnerReports />} />
            <Route path="/partner/pricing" element={<SmartPricing />} />
            <Route path="/partner/profile" element={<PartnerProfile />} />

          </Route>

          {/* Rota 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <NotificationToasts />
    </NotificationProvider>
  );
}

export default App;
