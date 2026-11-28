export function publicAsset(path: string) {
  const cleanPath = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export const isStaticSite = import.meta.env.VITE_STATIC_SITE === "true";
