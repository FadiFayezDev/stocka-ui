"use client";

import Link from "next/link";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Package,
  Tags,
  Warehouse,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  { title: "لوحة التحكم", name: "dashboard", href: "/", icon: LayoutDashboard },
  { title: "المنتجات", name: "products", href: "/pages/products", icon: Package },
  { title: "الأقسام", name: "categories", href: "/pages/categories", icon: Tags },
  { title: "المخزون", name: "inventory", href: "/pages/inventory", icon: Warehouse },
  { title: "الطلبات", name: "orders", href: "/pages/orders", icon: ShoppingCart },
  { title: "العملاء", name: "customers", href: "/pages/customers", icon: Users },
  { title: "التقارير", name: "reports", href: "/pages/reports", icon: BarChart3 },
  { title: "الإعدادات", name: "settings", href: "/settings", icon: Settings },
];

export function Sidebar() {  
  const [currentPath, setCurrentPath] = useState<string>("/");

  return (
    <aside className="hidden h-full w-56 border-l border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
      <div className="flex w-full h-full flex-col">
        <div className="flex h-16 items-center justify-center border-b border-sidebar-border px-6">
          <span className="text-lg font-semibold">إدارة السوبر ماركت</span>
        </div>

        <ScrollArea className="flex-1">
          <nav className="space-y-2 p-4">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link className="flex" key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    onClick={() => setCurrentPath(item.name)}
                    className={`w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rtl:flex-row-reverse ${currentPath === item.name ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.title}
                  </Button>
                </Link>
              );
            })}
          </nav>
        </ScrollArea>
      </div>
    </aside>
  );
}
