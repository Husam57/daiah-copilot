import type { MetadataRoute } from "next";

/** بيان التطبيق لتمكين اختصار سطح المكتب وتثبيت المنصة بالأيقونة المعتمدة. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "رفيق الداعية",
    short_name: "رفيق الداعية",
    description: "منصة معرفية بمحتوى معتمد لخدمة الدعاة والمصلحين.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#0f4c47",
    dir: "rtl",
    lang: "ar",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
