import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CRP SLOPE 2027",
    short_name: "CRP SLOPE",
    description:
      "National Conference on Resilient Practices in Slope Stability: Geotechnical, Transportation and Mining Applications.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#641c2b",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
