import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Portal from './pages/Portal';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import NotFound from './pages/NotFound';
import SocialFeed from './pages/social/SocialFeed';
import PublicProfile from './pages/social/PublicProfile';
import DeliveryHome from './pages/delivery/DeliveryHome';
import RestaurantDetails from './pages/delivery/RestaurantDetails';
import EventsHome from './pages/events/EventsHome';
import EventDetails from './pages/events/EventDetails';
import TravelHome from './pages/travel/TravelHome';
import TravelDetails from './pages/travel/TravelDetails';
import ServicesHome from './pages/services/ServicesHome';
import ServiceDetails from './pages/services/ServiceDetails';
import ShopHome from './pages/shop/ShopHome';
import ProductDetails from './pages/shop/ProductDetails';
import Cart from './pages/Cart';
import Activity from './pages/Activity';
import Favorites from './pages/Favorites';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Partner Pages
import PartnerDashboard from './pages/partner/PartnerDashboard';
import PartnerMenu from './pages/partner/PartnerMenu';
import PartnerOrders from './pages/partner/PartnerOrders';
import PartnerReviews from './pages/partner/PartnerReviews';
import PartnerFinance from './pages/partner/PartnerFinance';
import PartnerMarketing from './pages/partner/PartnerMarketing';
import PartnerAvailability from './pages/partner/PartnerAvailability';
import PartnerReports from './pages/partner/PartnerReports';
import SmartPricing from './pages/partner/SmartPricing';
import PartnerProfile from './pages/partner/PartnerProfile';
import PartnerChat from './pages/partner/PartnerChat';
import PartnerSocialFeed from './pages/partner/PartnerSocialFeed'; 
import HomeRedirector from './pages/HomeRedirector'; // Importando o novo componente

function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Rotas Principais da Aplicação (com AppShell) */}
        <Route path="/" element={<AppShell />}>
          <Route index element={<HomeRedirector />} /> {/* Redirecionador para a home correta */}
          <Route path="portal" element={<Portal />} /> {/* Rota explícita para o Portal do cliente */}

          {/* Módulos do Cliente */}
          <Route path="social" element={<SocialFeed />} />
          <Route path="profile/:id" element={<PublicProfile />} />
          <Route path="delivery" element={<DeliveryHome />} />
          <Route path="delivery/:id" element={<RestaurantDetails />} />
          <Route path="events" element={<EventsHome />} />
          <Route path="events/:id" element={<EventDetails />} />
          <Route path="travel" element={<TravelHome />} />
          <Route path="travel/:id" element={<TravelDetails />} />
          <Route path="services" element={<ServicesHome />} />
          <Route path="services/:id" element={<ServiceDetails />} />
          <Route path="shop" element={<ShopHome />} />
          <Route path="shop/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="activity" element={<Activity />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />

          {/* Módulos do Parceiro (integrados ao AppShell) */}
          <Route path="partner/dashboard" element={<PartnerDashboard />} />
          <Route path="partner/menu" element={<PartnerMenu />} />
          <Route path="partner/orders" element={<PartnerOrders />} />
          <Route path="partner/reviews" element={<PartnerReviews />} />
          <Route path="partner/finance" element={<PartnerFinance />} />
          <Route path="partner/marketing" element={<PartnerMarketing />} />
          <Route path="partner/schedule" element={<PartnerAvailability />} />
          <Route path="partner/reports" element={<PartnerReports />} />
          <Route path="partner/pricing" element={<SmartPricing />} />
          <Route path="partner/profile" element={<PartnerProfile />} />
          <Route path="partner/chat" element={<PartnerChat />} />
          <Route path="partner/social-feed" element={<PartnerSocialFeed />} />
        </Route>

        {/* Catch-all para rotas não encontradas */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;