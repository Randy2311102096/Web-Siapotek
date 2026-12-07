import Link from "next/link";
import { keluar } from "@/app/login/actions";
import { Bell, LogOut, Plus } from "lucide-react";
import { tanggalHariIni } from "@/lib/format";
import { type PengaturanApotek } from "@/lib/pengaturan";

export default function Topbar({
  nama,
  peran,
  apotek,
}: {
  nama: string;
  peran: string;
  apotek: PengaturanApotek;
}) {
  const inisial = nama
    .split(" ")
    .map((k) => k[0])
    .join("")
    .slice(0, 2);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 bg-white border-b border-bingkai">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="grid place-items-center w-8 h-8 shrink-0 rounded-kontrol bg-utama text-white">
          <Plus size={18} />
        </div>
        <div className="leading-tight min-w-0">
          <p className="font-bold text-[14px] truncate">{apotek.namaApotek}</p>
          <p className="text-[11px] text-slate-500 truncate">{tanggalHariIni()}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/peringatan"
          className="p-2 rounded-kontrol text-slate-500 hover:bg-slate-100"
          aria-label="Peringatan"
        >
          <Bell size={18} />
        </Link>

        <div
          title={`${nama} (${peran})`}
          className="grid place-items-center w-9 h-9 rounded-full bg-lembut text-utama font-bold text-[13px]"
        >
          {inisial}
        </div>

        <form action={keluar}>
          <button
            type="submit"
            title="Keluar"
            className="p-2 text-error hover:bg-red-50 rounded-kontrol"
          >
            <LogOut size={16} />
          </button>
        </form>
      </div>
    </header>
  );
}