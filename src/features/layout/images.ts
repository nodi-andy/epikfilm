/**
 * Logo asset for header, favicon, and fallback in filme/team.
 * Import and pass to Astro Image component.
 */
import type { ImageMetadata } from "astro";
import logoUrl from "./images/logo.png";

export const logo: ImageMetadata = logoUrl;
export const logoWidth = 440;
export const logoHeight = 314;
