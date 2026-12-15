import { siteConfig } from "@/config/site";
import type { MetadataRoute } from "next";

const baseUrl = `https://${siteConfig.contact.website}`;

const pages = [
  "",
  "/dates",
  "/schedule",
  "/speakers",
  "/sponsorship",
  "/committee",
  "/publications",
  "/venue",
  "/accommodation",
  "/submission",
  "/register",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
