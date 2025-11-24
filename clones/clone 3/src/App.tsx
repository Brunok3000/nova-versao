import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Portal from './pages/Portal'; // Restaurando o Portal como Home
import SocialFeed from './pages/social/SocialFeed'; // Social movido para rota específica
import DeliveryHome from './pages/delivery/DeliveryHome';
import RestaurantDetail from './pages/delivery/RestaurantDetail';
import Cart from './pages/delivery/Cart';
import EventsHome from './pages/events/EventsHome';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import TravelHome from './pages/travel/TravelHome';
import PlaceDetail from './pages/PlaceDetail';
import SearchResults from './pages/SearchResults';
import UniversalSearch from './pages/UniversalSearch';
import Profile from './pages/Profile';
import MyActivity from './pages/MyActivity';
import LoginScreen from './pages/auth/LoginScreen';
import PartnerDashboard from './pages/partner/PartnerDashboard';
import Settings from './pages/Settings';
import MyTickets from './pages/MyTickets';
import Orders from './pages/Orders';
import Reservations from './pages/Reservations';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<LoginScreen />} />
        
        {/* App Routes (Wrapped in MainLayout) */}
        <Route element={<MainLayout />}>
          {/* O Portal é a Home Principal */}
          <Route path="/" element={<Portal />} />
          
          {/* Módulos Específicos (Clones) */}
          <Route path="/social" element={<SocialFeed />} />
          
          <Route path="/delivery" element={<DeliveryHome />} />
          <Route path="/restaurant/:id" element={<RestaurantDetail />} />
          <Route path="/cart" element={<Cart />} />
          
          <Route path="/events" element={<EventsHome />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          
          <Route path="/travel" element={<TravelHome />} />
          <Route path="/detail/:id" element={<PlaceDetail />} />
          <Route path="/search-results" element={<SearchResults />} />
          
          {/* Funcionalidades Transversais */}
          <Route path="/search" element={<UniversalSearch />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/my-activity" element={<MyActivity />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/partner" element={<PartnerDashboard />} />
          
          {/* Placeholders */}
          <Route path="/notifications" element={<div className="p-4">Notificações (Em breve)</div>} />
          <Route path="/highlights" element={<div className="p-4">Destaques (Em breve)</div>} />
          <Route path="/add-post" element={<div className="p-4">Criar Post (Em breve)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
