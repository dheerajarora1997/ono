import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OverAndOut Organisation - Empowering Youth, Inspiring Change",
    short_name: "ONO",
    description:
      "OverAndOut Organisation (ONO) is an 80G certified NGO empowering India's youth through education, health, environment, and community development programs across 40+ cities.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2a9e2c",
    orientation: "portrait-primary",
    categories: ["nonprofit", "social", "education"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
