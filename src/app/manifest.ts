import type { MetadataRoute } from "next";
import { EDITION } from "@/config/appEdition";

/** PWA manifest of the running edition (Gaia Chinese / Japanese / Korean Studio). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: EDITION.appName,
    short_name: EDITION.shortName,
    description: EDITION.description,
    start_url: "/text",
    display: "standalone",
    background_color: "#FFF9F1",
    theme_color: "#FFF9F1",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
