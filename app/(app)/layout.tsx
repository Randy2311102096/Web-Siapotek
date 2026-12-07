import Topbar from "@/components/Topbar";
import MobileNav from "@/components/MobileNav";
import { menuUntuk } from "@/lib/nav";
import { wajibLogin } from "@/lib/auth";
import { ringkasan } from "@/lib/data";
import { ambilPengaturan } from "@/lib/pengaturan";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const s = await wajibLogin();
  const [r, apotek] = await Promise.all([ringkasan(), ambilPengaturan()]);
  const menu = menuUntuk(s.peran).map((m) =>
    m.href === "/peringatan" ? { ...m, badge: r.perhatian } : m
  );

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50">
      <Topbar nama={s.nama} peran={s.peran} apotek={apotek} />
      <main className="flex-1 p-4 pb-24">{children}</main>
      <MobileNav menu={menu} peran={s.peran} apotek={apotek.namaApotek} cabang={apotek.cabang} />
    </div>
  );
}