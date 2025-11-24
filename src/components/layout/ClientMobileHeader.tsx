import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useNotifications } from '@/context/NotificationContext';

export default function ClientMobileHeader() {
  const { cartCount } = useCart();
  const { notifications } = useNotifications();
  const notificationCount = notifications.length;

  return (
    <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border z-40 flex items-center justify-between px-4">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20" />
      
      <div className="flex items-center gap-1">
        {/* Mobile Cart */}
        <Link to="/cart" className="p-2 text-zinc-400 hover:text-white relative">
          <ShoppingCart size={20} />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-background"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Mobile Notification Bell */}
        <Link to="/notifications" className="p-2 text-zinc-400 hover:text-white relative">
          <Bell size={20} />
          {notificationCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
          )}
        </Link>
      </div>
    </header>
  );
}