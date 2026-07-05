import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Kernel & Bias",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#121216",
    icons: [
      {
        src: "/brand/Logo_KernelyBias_Circulo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}
