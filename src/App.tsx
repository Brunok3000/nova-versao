import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import PartnerAppShell from './components/layout/PartnerAppShell'; // Importando o novo PartnerAppShell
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
import ServicesHome from './pages/services/ServiceDetails';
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
import PartnerPortal from './pages/partner/PartnerPortal'; // Atualizado para PartnerPortal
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
import HomeRedirector from './pages/HomeRedirector';
import Search from './pages/Search'; // Importar Search

function App() {
  return (
    <Router>
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Rota Raiz com Redirecionador */}
        <Route path="/" element={<HomeRedirector />} />

        {/* Rotas Principais da Aplicação para CLIENTES (com AppShell) */}
        <Route path="/" element={<AppShell />}>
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
          <Route path="settings" element={<Settings />} /> {/* Configurações do cliente */}
          <Route path="search" element={<Search />} /> {/* Rota de busca universal */}
        </Route>

        {/* Rotas Principais da Aplicação para PARCEIROS (com PartnerAppShell) */}
        <Route path="/partner" element={<PartnerAppShell />}>
          <Route path="portal" element={<PartnerPortal />} /> {/* Atualizado para PartnerPortal */}
          <Route path="menu" element={<PartnerMenu />} />
          <Route path="orders" element={<PartnerOrders />} />
          <Route path="reviews" element={<PartnerReviews />} />
          <Route path="finance" element={<PartnerFinance />} />
          <Route path="marketing" element={<PartnerMarketing />} />
          <Route path="schedule" element={<PartnerAvailability />} />
          <Route path="reports" element={<PartnerReports />} />
          <Route path="pricing" element={<SmartPricing />} />
          <Route path="profile" element={<PartnerProfile />} />
          <Route path="chat" element={<PartnerChat />} />
          <Route path="social-feed" element={<PartnerSocialFeed />} />
          <Route path="settings" element={<Settings />} /> {/* Configurações do parceiro (pode ser um componente diferente no futuro) */}
          <Route path="search" element={<Search />} /> {/* Rota de busca universal para parceiros */}
        </Route>

        {/* Catch-all para rotas não encontradas */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;