'use client';

import { useEffect, useState } from 'react';
import { notificationService } from '@/services/notification.service';

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    const result = await notificationService.requestPermission();
    setPermission(result);
    return result;
  };

  return { permission, requestPermission };
}
