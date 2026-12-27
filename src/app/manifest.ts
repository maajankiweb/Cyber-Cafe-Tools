import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cyber Cafe Tools — Smart Print & CSC Utilities",
    short_name: "Cafe Tools",
    description:
      "Passport photos, PVC ID cards, PDF tools, Customer File Drop, Galla Hisab, and 150+ Indian & Bihar Government portals.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFBFD",
    theme_color: "#047857",
    orientation: "any",
    categories: ["utilities", "productivity", "business"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
