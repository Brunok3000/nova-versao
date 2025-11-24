import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PartnerProvider } from './context/PartnerContext';
import { ToastProvider } from './context/ToastContext';
import PartnerLayout from './layouts/PartnerLayout';
import PartnerDashboard from './pages/partner/PartnerDashboard';
import PartnerMenu from './pages/partner/PartnerMenu';
import PartnerOrders from './pages/partner/PartnerOrders';
import PartnerReviews from './pages/partner/PartnerReviews';
import PartnerFinance from './pages/partner/PartnerFinance';
import PartnerMarketing from './pages/partner/PartnerMarketing';
import PartnerAvailability from './pages/partner/PartnerAvailability';
import PartnerSocialFeed from './pages/partner/PartnerSocialFeed'; // NOVA PÁGINA

function App() {
  // Em uma aplicação real, você obteria o accountType do contexto de autenticação.
  // Para este exercício, vamos simular que estamos sempre no contexto de parceiro.
  const accountType = 'partner'; // Simula um usuário parceiro para este contexto

  return (
    <Router>
      <ToastProvider>
        {accountType === 'partner' ? (
          <PartnerProvider>
            <Routes>
              <Route path="/partner" element={<PartnerLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<PartnerDashboard />} />
                <Route path="menu" element={<PartnerMenu />} />
                <Route path="orders" element={<PartnerOrders />} />
                <Route path="reviews" element={<PartnerReviews />} />
                <Route path="finance" element={<PartnerFinance />} />
                <Route path="marketing" element={<PartnerMarketing />} />
                <Route path="availability" element={<PartnerAvailability />} />
                <Route path="social-feed" element={<PartnerSocialFeed />} /> {/* NOVA ROTA */}
              </Route>
              {/* Redireciona qualquer outra rota para o dashboard do parceiro se for parceiro */}
              <Route path="*" element={<Navigate to="/partner/dashboard" replace />} />
            </Routes>
          </PartnerProvider>
        ) : (
          // Esta parte lidaria com as rotas do usuário regular, que não estão no escopo desta solicitação
          <Routes>
            <Route path="/" element={<div>Aplicativo do Usuário (Não implementado)</div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </ToastProvider>
    </Router>
  );
}

export default App;