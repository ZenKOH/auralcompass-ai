import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AuralCompass AI",
    short_name: "AuralCompass",
    description:
      "Safe personal sound experiments for relaxation and therapy readiness.",
    start_url: "/",
    display: "standalone",
    background_color: "#071b24",
    theme_color: "#071b24",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
