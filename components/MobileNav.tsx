"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  ShoppingCart,
  Package,
  Bell,
  LineChart,
  Database,
  Settings,
  Menu,
  X,
  Plus,
  LogOut,
} from "lucide-react";
import type { MenuItem } from "@/lib/nav";
import { keluar } from "@/app/login/actions";

const ikon: Record<string, React.ElementType> = {
  beranda: LayoutGrid,
  kasir: ShoppingCart,
  stok: Package,
  peringatan: Bell,
  laporan: LineChart,
  data: Database,
  pengaturan: Settings,
};

export default function MobileNav({
  menu,
  peran,
  apotek,
  cabang,
}: {
  menu: MenuItem[];
  peran: string;
  apotek: string;
  cabang: string;
}) {
  const path = usePathname();
  const [bukaDrawer, setBukaDrawer] = useState(false);

  const menuUtama = menu.slice(0, 4);

  return (
    <>
      {/* Bilah Navigasi Bawah */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-white border-t border-bingkai px-2 py-1.5 flex items-center justify-around">
        {menuUtama.map((m) => {
          const Ikon = ikon[m.ikon] || LayoutGrid;
          const aktif = path.startsWith(m.href);
          return (
            <Link
              key={m.href}
              href={m.href}
              className={`relative flex flex-col items-center justify-center flex-1 py-1.5 rounded-kontrol text-[11px] font-medium transition-colors ${
                aktif ? "text-utama bg-lembut/60 font-semibold" : "text-slate-500"
              }`}
            >
              <div className="relative">
                <Ikon size={20} />
                {!!m.badge && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-error text-white text-[10px] font-bold grid place-items-center">
                    {m.badge}
                  </span>
                )}
              </div>
              <span className="mt-1 truncate max-w-[64px]">{m.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setBukaDrawer(true)}
          className="flex flex-col items-center justify-center flex-1 py-1.5 rounded-kontrol text-[11px] font-medium text-slate-500 hover:text-utama"
        >
          <Menu size={20} />
          <span className="mt-1">Menu</span>
        </button>
      </nav>

      {/* Overlay & Drawer Menu Lengkap */}
      {bukaDrawer && (
        <div className="fixed inset-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 flex flex-col justify-end bg-slate-900/40 backdrop-blur-[1px]">
          <div
            className="flex-1"
            onClick={() => setBukaDrawer(false)}
            aria-hidden="true"
          />
          <div className="bg-white rounded-t-2xl border-t border-bingkai p-5 max-h-[85vh] overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-bingkai">
              <div className="flex items-center gap-2.5">
                <div className="grid place-items-center w-9 h-9 rounded-kontrol bg-utama text-white">
                  <Plus size={20} />
                </div>
                <div className="leading-tight">
                  <p className="font-extrabold text-utama text-[16px]">SIAPOTEK</p>
                  <p className="text-[11px] text-slate-500">
                    {apotek} · Cabang {cabang} ({peran})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBukaDrawer(false)}
                className="p-2 rounded-kontrol text-slate-500 hover:bg-slate-100"
                aria-label="Tutup menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              {menu.map((m) => {
                const Ikon = ikon[m.ikon] || LayoutGrid;
                const aktif = path.startsWith(m.href);
                return (
                  <Link
                    key={m.href}
                    href={m.href}
                    onClick={() => setBukaDrawer(false)}
                    className={`flex items-center gap-3 h-12 px-3.5 rounded-kontrol font-medium ${
                      aktif
                        ? "bg-lembut text-utama font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Ikon size={20} />
                    <span className="flex-1 text-[14px]">{m.label}</span>
                    {!!m.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-red-50 text-[12px] font-bold text-error">
                        {m.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-bingkai">
              <form action={keluar}>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 h-11 rounded-kontrol bg-red-50 text-error font-bold text-[14px]"
                >
                  <LogOut size={18} />
                  <span>Keluar dari Akun</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}