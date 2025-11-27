import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import PartnerAppShell from './components/layout/PartnerAppShell';
import SmartShell from './components/layout/SmartShell';
import Loading from './features/shared/Loading';

// Contexts
import { DatabaseProvider } from './contexts/DatabaseContext';
import { ToastProvider } from './contexts/ToastContext'; // Moved up
import { NotificationProvider } from './contexts/NotificationContext'; // Moved up
import { AppProvider } from './contexts/AppContext'; // Moved down, now wrapped by ToastProvider
import { SocialProvider } from './contexts/SocialContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { CartProvider } from './contexts/CartContext';
import { PartnerProvider } from './contexts/PartnerContext';
import { ReviewsProvider } from './contexts/ReviewsContext';
import { useRoleGuard } from './lib/supabase/roleGuard';

// Lazy Load Features (User)
const Portal = lazy(() => import('./features/user/portal/Portal'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const NotFound = lazy(() => import('./pages/NotFound'));
const SocialFeed = lazy(() => import('./features/user/social/SocialFeed'));
const PublicProfile = lazy(() => import('./features/user/social/PublicProfile'));
const DeliveryHome = lazy(() => import('./features/user/delivery/DeliveryHome'));
const RestaurantDetails = lazy(() => import('./features/user/delivery/RestaurantDetails'));
const EventsHome = lazy(() => import('./features/user/events/EventsHome'));
const EventDetails = lazy(() => import('./features/user/events/EventDetails'));
const TravelHome = lazy(() => import('./features/user/travel/TravelHome'));
const TravelDetails = lazy(() => import('./features/user/travel/TravelDetails'));
const ServicesHome = lazy(() => import('./features/user/services/ServicesHome'));
const ServiceDetails = lazy(() => import('./features/user/services/ServiceDetails'));
const ShopHome = lazy(() => import('./features/user/shop/ShopHome'));
const ProductDetails = lazy(() => import('./features/user/shop/ProductDetails'));
const Cart = lazy(() => import('./features/user/cart/Cart'));
const Activity = lazy(() => import('./features/user/activity/Activity'));
const Favorites = lazy(() => import('./features/user/favorites/Favorites'));
const Notifications = lazy(() => import('./features/user/notifications/Notifications'));
const Profile = lazy(() => import('./features/user/profile/Profile'));
const Settings = lazy(() => import('./features/user/settings/Settings'));
const Search = lazy(() => import('./features/user/search/Search'));
const HomeRedirector = lazy(() => import('./pages/HomeRedirector'));

// Lazy Load Features (Partner)
const PartnerPortal = lazy(() => import('./features/partner/portal/PartnerPortal'));
const PartnerMenu = lazy(() => import('./features/partner/menu/PartnerMenu'));
const PartnerOrders = lazy(() => import('./features/partner/orders/PartnerOrders'));
const PartnerReviews = lazy(() => import('./features/partner/reviews/PartnerReviews'));
const PartnerFinance = lazy(() => import('./features/partner/finance/PartnerFinance'));
const PartnerMarketing = lazy(() => import('./features/partner/marketing/PartnerMarketing'));
const PartnerAvailability = lazy(() => import('./features/partner/schedule/PartnerAvailability'));
const PartnerReports = lazy(() => import('./features/partner/reports/PartnerReports'));
const SmartPricing = lazy(() => import('./features/partner/marketing/SmartPricing'));
const PartnerProfile = lazy(() => import('./features/partner/profile/PartnerProfile'));
const PartnerChat = lazy(() => import('./features/partner/chat/PartnerChat'));

// Protected Route Component
const PartnerRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthorized, isLoading } = useRoleGuard('partner');

  if (isLoading) return <Loading />;
  if (!isAuthorized) return null; // Hook handles redirect

  return children;
};

function App() {
  return (
    <DatabaseProvider>
      <ToastProvider> {/* ToastProvider now wraps AppProvider */}
        <NotificationProvider>
          <AppProvider> {/* AppProvider is now inside ToastProvider */}
            <SocialProvider>
              <FavoritesProvider>
                <CartProvider>
                  <PartnerProvider>
                    <ReviewsProvider>
                      <Router>
                        <Suspense fallback={<Loading />}>
                          <Routes>
                            {/* Rotas de Autenticação */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/forgot-password" element={<ForgotPassword />} />

                            {/* Rota Raiz com Redirecionador */}
                            <Route path="/" element={<HomeRedirector />} />

                            {/* Rotas Sociais Unificadas */}
                            <Route path="/" element={<SmartShell />}>
                              <Route path="social" element={<SocialFeed />} />
                              <Route path="profile/:id" element={<PublicProfile />} />
                              <Route path="profile" element={<Profile />} />
                              <Route path="search" element={<Search />} />
                            </Route>

                            {/* Rotas de CLIENTES */}
                            <Route path="/" element={<AppShell />}>
                              <Route path="portal" element={<Portal />} />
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
                              <Route path="settings" element={<Settings />} />
                            </Route>

                            {/* Rotas de PARCEIROS (Protegidas) */}
                            <Route path="/partner" element={
                              <PartnerRoute>
                                <PartnerAppShell />
                              </PartnerRoute>
                            }>
                              <Route path="portal" element={<PartnerPortal />} />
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
                              <Route path="settings" element={<Settings />} />
                            </Route>

                            {/* Catch-all */}
                            <Route path="*" element={<NotFound />} />
                          </Routes>
                        </Suspense>
                      </Router>
                    </ReviewsProvider>
                  </PartnerProvider>
                </CartProvider>
              </FavoritesProvider>
            </SocialProvider>
          </AppProvider>
        </NotificationProvider>
      </ToastProvider>
    </DatabaseProvider>
  );
}

export default App;