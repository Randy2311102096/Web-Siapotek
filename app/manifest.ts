import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SIAPOTEK · Sistem Informasi Apotek",
    short_name: "SIAPOTEK",
    description: "Aplikasi Manajemen Kasir dan Stok Apotek",
    start_url: "/beranda",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0d9488",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}