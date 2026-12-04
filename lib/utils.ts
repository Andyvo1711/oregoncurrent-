export const SITE_NAME = "Oregon Current";
export const SITE_TAGLINE = "News, Life and the Oregon Way.";
export const PLACEHOLDER_IMAGE = "/placeholder-image.svg";

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://www.oregoncurrent.cloud";
}

export function safeImage(value: string | undefined | null): string {
  if (!value || typeof value !== "string" || value.trim().length === 0) {
    return PLACEHOLDER_IMAGE;
  }
  return value;
}

export function calculateReadingTime(content: string | undefined | null): number {
  if (!content) return 1;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "OC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
