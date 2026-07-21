"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard, CalendarCheck, Landmark, Store, UserPlus, CalendarDays,
  BarChart3, Star, Settings, Bell, Menu, X, Search, ChevronLeft, ArrowUpRight,
} from "lucide-react";
import { adminMetrics, adminNotifications } from "@/data/admin-metrics";
import { avatar } from "@/data/images";
import { cn } from "@/lib/utils";
import { EASE_SMOOTH } from "@/lib/animations";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Manage",
    items: [
      { href: "/admin/bookings", label: "Bookings", icon: CalendarCheck, badge: adminMetrics.pendingApprovals },
      { href: "/admin/venues", label: "Venues", icon: Landmark },
      { href: "/admin/vendors", label: "Vendors", icon: Store },
      { href: "/admin/leads", label: "Leads", icon: UserPlus, badge: adminMetrics.newLeadsThisWeek },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/admin/calendar", label: "Calendar", icon: CalendarDays },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { href: "/admin/reviews", label: "Reviews", icon: Star },
    ],
  },
  {
    label: "System",
    items: [{ href: "/admin/settings", label: "Settings", icon: Settings }],
  },
];

const PAGE_TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/bookings": "Bookings",
  "/admin/venues": "Venues",
  "/admin/vendors": "Vendors",
  "/admin/leads": "Leads",
  "/admin/calendar": "Calendar",
  "/admin/analytics": "Analytics",
  "/admin/reviews": "Reviews",
  "/admin/settings": "Settings",
};

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2 px-5 py-6" aria-label="Maison Éternel — back to site">
        <span className="font-display text-lg font-semibold tracking-caps text-ivory-100">M</span>
        <span className="text-[8px] text-champagne-500" aria-hidden>◆</span>
        <span className="font-body text-lg font-light tracking-wide2 text-ivory-300">É</span>
        {!collapsed && <span className="ml-1 text-[10px] tracking-wide2 text-ivory-300/60">ADMIN</span>}
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 pb-6" aria-label="Admin navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mt-5 first:mt-0">
            {!collapsed && (
              <p className="mb-2 px-3 text-[10px] font-medium tracking-wide2 text-ivory-300/40">
                {group.label.toUpperCase()}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors duration-fast",
                        active
                          ? "bg-champagne-500/10 text-champagne-400"
                          : "text-ivory-300/70 hover:bg-ivory-50/5 hover:text-ivory-100"
                      )}
                    >
                      {active && (
                        <span className="absolute inset-y-1.5 left-0 w-1 rounded-full bg-champagne-500" aria-hidden />
                      )}
                      <Icon size={17} className="shrink-0" aria-hidden />
                      {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                      {!collapsed && "badge" in item && item.badge ? (
                        <span className="rounded-full bg-champagne-500/20 px-2 py-0.5 text-[10px] font-medium text-champagne-400">
                          {item.badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <Link
        href="/"
        className="mx-3 mb-5 flex items-center gap-2 rounded-lg border border-ivory-50/10 px-3 py-2.5 text-xs text-ivory-300/70 transition-colors hover:border-champagne-500/40 hover:text-champagne-400"
      >
        <ArrowUpRight size={14} aria-hidden />
        {!collapsed && "View public site"}
      </Link>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = adminNotifications.filter((n) => n.unread).length;

  return (
    <div className="min-h-screen bg-ivory-100">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden bg-[#1E1B18] transition-all duration-slow ease-smooth lg:block",
          collapsed ? "w-[72px]" : "w-[260px]"
        )}
      >
        <SidebarContent collapsed={collapsed} />
        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-8 flex h-6 w-6 items-center justify-center rounded-full border border-ivory-300 bg-ivory-50 text-warm-gray shadow-warm-sm transition-transform hover:text-champagne-700"
        >
          <ChevronLeft size={13} className={cn("transition-transform duration-slow", collapsed && "rotate-180")} aria-hidden />
        </button>
      </aside>

      {/* Mobile sidebar sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-soft-black/60"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0, transition: { duration: 0.4, ease: EASE_SMOOTH } }}
              exit={{ x: "-100%", transition: { duration: 0.25 } }}
              className="absolute inset-y-0 left-0 w-[260px] bg-[#1E1B18]"
            >
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-5 text-ivory-300 hover:text-ivory-50"
              >
                <X size={18} aria-hidden />
              </button>
              <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className={cn("transition-all duration-slow ease-smooth", collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]")}>
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-ivory-300 bg-ivory-50/95 px-4 backdrop-blur md:px-6">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-charcoal lg:hidden"
          >
            <Menu size={19} aria-hidden />
          </button>

          <div className="min-w-0">
            <h1 className="truncate font-display text-xl font-semibold text-soft-black">
              {PAGE_TITLES[pathname ?? ""] ?? "Admin"}
            </h1>
            <p className="hidden text-[11px] text-muted-stone md:block">Maison Éternel · Operations</p>
          </div>

          <div className="relative mx-auto hidden max-w-md flex-1 md:block">
            <Search size={14} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-stone" aria-hidden />
            <input
              type="search"
              placeholder="Search bookings, venues, couples…"
              aria-label="Global search"
              className="w-full rounded-lg border border-ivory-300 bg-ivory-100 py-2 pl-9 pr-4 text-sm placeholder:text-muted-stone focus:border-champagne-400 focus:outline-none focus:ring-2 focus:ring-champagne-400/20"
            />
          </div>

          <div className="relative ml-auto flex items-center gap-2 md:ml-0">
            <button
              onClick={() => setNotifOpen((o) => !o)}
              aria-label={`Notifications — ${unread} unread`}
              aria-expanded={notifOpen}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-charcoal transition-colors hover:bg-ivory-200"
            >
              <Bell size={17} aria-hidden />
              {unread > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[9px] font-medium text-white">
                  {unread}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2.5 rounded-lg py-1.5 pl-1.5 pr-3 transition-colors hover:bg-ivory-200">
              <Image src={avatar(47)} alt="" width={30} height={30} className="rounded-full" />
              <div className="hidden text-left md:block">
                <p className="text-xs font-medium text-soft-black">Camille D.</p>
                <p className="text-[10px] text-muted-stone">Administrator</p>
              </div>
            </div>

            {/* Notification panel */}
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE_SMOOTH } }}
                  exit={{ opacity: 0, y: 6, transition: { duration: 0.15 } }}
                  className="absolute right-0 top-12 w-[340px] overflow-hidden rounded-xl border border-ivory-300 bg-ivory-50 shadow-warm-xl"
                  role="region"
                  aria-label="Notifications"
                >
                  <p className="border-b border-ivory-200 px-5 py-3 text-xs font-medium tracking-caps text-warm-gray">
                    NOTIFICATIONS
                  </p>
                  <ul className="max-h-[320px] overflow-y-auto">
                    {adminNotifications.map((n) => (
                      <li
                        key={n.id}
                        className={cn(
                          "border-b border-ivory-200 px-5 py-3.5 last:border-0",
                          n.unread && "bg-champagne-50/60"
                        )}
                      >
                        <p className="flex items-center gap-2 text-sm font-medium text-soft-black">
                          {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-champagne-500" aria-hidden />}
                          {n.title}
                        </p>
                        <p className="mt-0.5 text-xs text-warm-gray">{n.body}</p>
                        <p className="mt-1 font-mono text-[10px] text-muted-stone">{n.time}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
