import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  Syringe,
  Package,
  Calendar,
  Box,
  Heart,
  Info,
  type LucideIcon,
} from 'lucide-react';
import { useNotifications } from '@/store/notificationStore';
import type { NotificationType } from '@/types';
import { cn } from '@/lib/utils';

const iconMap: Record<NotificationType, LucideIcon> = {
  vaccination: Syringe,
  order: Package,
  appointment: Calendar,
  stock: Box,
  adoption: Heart,
  system: Info,
};

const colorMap: Record<NotificationType, string> = {
  vaccination: 'bg-emerald-50 text-emerald-600',
  order: 'bg-blue-50 text-blue-600',
  appointment: 'bg-brand-50 text-brand-600',
  stock: 'bg-amber-50 text-amber-600',
  adoption: 'bg-rose-50 text-rose-600',
  system: 'bg-gray-100 text-gray-600',
};

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const items = useNotifications((s) => s.items);
  const markRead = useNotifications((s) => s.markRead);
  const markAllRead = useNotifications((s) => s.markAllRead);
  const unread = items.filter((n) => !n.read).length;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative grid place-items-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-gray-700" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 grid place-items-center w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold ring-2 ring-white">
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-[360px] max-w-[92vw] origin-top-right bg-white rounded-2xl border border-gray-100 shadow-soft-lg overflow-hidden z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <p className="font-display font-semibold">Notifications</p>
              {unread > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-xs font-semibold text-brand-600 hover:underline"
                >
                  Mark all read
                </button>
              )}
            </div>
            <ul className="max-h-[420px] overflow-auto">
              {items.length === 0 && (
                <li className="px-4 py-10 text-center text-sm text-gray-500">
                  You're all caught up.
                </li>
              )}
              {items.map((n) => {
                const Icon = iconMap[n.type];
                const content = (
                  <div className="flex gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left">
                    <span
                      className={cn(
                        'flex-shrink-0 w-9 h-9 rounded-xl grid place-items-center',
                        colorMap[n.type],
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={cn(
                          'text-sm leading-snug',
                          n.read ? 'text-gray-700 font-medium' : 'text-gray-900 font-semibold',
                        )}
                      >
                        {n.title}
                      </p>
                      <p className="text-xs text-gray-500 leading-snug mt-0.5 line-clamp-2">
                        {n.body}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">{n.time}</p>
                    </div>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0 mt-2" />
                    )}
                  </div>
                );
                return (
                  <li key={n.id} className="border-b border-gray-50 last:border-0">
                    {n.href ? (
                      <Link
                        to={n.href}
                        onClick={() => {
                          markRead(n.id);
                          setOpen(false);
                        }}
                        className="block"
                      >
                        {content}
                      </Link>
                    ) : (
                      <button
                        onClick={() => markRead(n.id)}
                        className="block w-full"
                      >
                        {content}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="block text-center py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors border-t border-gray-100"
            >
              View all in dashboard →
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
