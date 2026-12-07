"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileBarChart2,
  LogOut,
  Store,
} from "lucide-react";

export default function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Halaman login tidak menampilkan header dan navigasi bawah
  if (pathname === "/login") {
    return <main className="min-h-screen bg-white">{children}</main>;
  }

  const handleLogout = async () => {
    if (!confirm("Keluar dari aplikasi Toko Sembako Iin?")) return;
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { href: "/", label: "Beranda", icon: LayoutDashboard },
    { href: "/stok", label: "Stok", icon: Package },
    { href: "/kasir", label: "Kasir & Bon", icon: ShoppingCart },
    { href: "/laporan", label: "Laporan", icon: FileBarChart2 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      {/* Container utama seukuran HP dengan latar putih */}
      <div className="w-full max-w-md bg-white min-h-screen flex flex-col shadow-sm relative">
        {/* Top Bar / Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-green-600 text-white flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900 leading-tight">
                Toko Sembako Iin
              </h1>
              <p className="text-xs text-green-600 font-medium">
                Pengelolaan Stok & Penjualan
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            title="Keluar"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </header>

        {/* Konten Utama (diberi padding bawah agar tidak tertutup bottom nav) */}
        <main className="flex-1 px-4 py-4 pb-24 bg-white">{children}</main>

        {/* Bottom Navigation Bar HP */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30 bg-white border-t border-gray-200 px-2 py-1.5">
          <div className="grid grid-cols-4 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl transition ${
                    isActive
                      ? "bg-green-50 text-green-700 font-bold"
                      : "text-gray-500 hover:text-gray-800 hover:bg-gray-50 font-medium"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mb-1 ${
                      isActive ? "text-green-600 stroke-[2.5]" : "text-gray-400"
                    }`}
                  />
                  <span className="text-[11px] leading-none">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}