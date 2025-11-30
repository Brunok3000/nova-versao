import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PartnerAppShell from './components/layout/PartnerAppShell';
import Loading from './features/shared/Loading';

// Contexts
import { DatabaseProvider } from './contexts/DatabaseContext';
import { ToastProvider } from './contexts/ToastContext';
import { AppProvider } from './contexts/AppContext';
import { PartnerProvider } from './contexts/PartnerContext';
import { ReviewsProvider } from './contexts/ReviewsContext';
import { B2BProvider } from './contexts/B2BContext';
import { useRoleGuard } from './lib/supabase/roleGuard';

// Lazy Load Features (Partner Only)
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

// B2B Features
const PartnerMarketplace = lazy(() => import('./features/partner/marketplace/PartnerMarketplace'));
const PartnerSuppliers = lazy(() => import('./features/partner/suppliers/PartnerSuppliers'));
const PartnerQuotes = lazy(() => import('./features/partner/quotes/PartnerQuotes'));
const PartnerConnections = lazy(() => import('./features/partner/connections/PartnerConnections'));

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
      <ToastProvider>
        <AppProvider>
          <PartnerProvider>
            <ReviewsProvider>
              <B2BProvider>
                <Router>
                  <Suspense fallback={<Loading />}>
                    <Routes>
                      {/* Redirect root to partner portal */}
                      <Route path="/" element={<Navigate to="/partner/portal" replace />} />

                      {/* Partner Routes (Protected) */}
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
                        <Route path="marketplace" element={<PartnerMarketplace />} />
                        <Route path="suppliers" element={<PartnerSuppliers />} />
                        <Route path="quotes" element={<PartnerQuotes />} />
                        <Route path="connections" element={<PartnerConnections />} />
                      </Route>

                      {/* Catch-all - redirect to partner portal */}
                      <Route path="*" element={<Navigate to="/partner/portal" replace />} />
                    </Routes>
                  </Suspense>
                </Router>
              </B2BProvider>
            </ReviewsProvider>
          </PartnerProvider>
        </AppProvider>
      </ToastProvider>
    </DatabaseProvider>
  );
}

export default App;