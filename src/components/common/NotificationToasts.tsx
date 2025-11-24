import React, { useEffect } from 'react';
import { useNotifications } from '../../context/NotificationContext';
import { Toast, ToastProvider, ToastViewport, ToastTitle, ToastDescription, ToastClose, ToastAction } from "@/components/ui/toast"; // ShadCN UI Toast
import { BellRing, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

const ICONS = {
  success: <CheckCircle className="text-green-500" />,
  error: <XCircle className="text-red-500" />,
  warning: <AlertTriangle className="text-yellow-500" />,
  info: <Info className="text-blue-500" />,
};

export function NotificationToasts() {
  const { notifications, removeNotification } = useNotifications();

  return (
    <ToastProvider swipeDirection="right">
      {notifications.map(({ id, type, title, message }) => (
        <Toast key={id} duration={5000} onOpenChange={() => removeNotification(id)} className="bg-zinc-900 border-zinc-800 text-white">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 mt-1">
                {ICONS[type] || <BellRing />}
            </div>
            <div className="grid gap-1">
              <ToastTitle>{title}</ToastTitle>
              <ToastDescription>{message}</ToastDescription>
            </div>
            <ToastClose />
          </div>
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
