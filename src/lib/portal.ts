const STORAGE_KEY = "itobe-portail";

export type PortailCompte = "media" | "edition";
export type Portail = PortailCompte | "production";

export function normaliserPortailCompte(portail: unknown): PortailCompte | undefined {
  return portail === "edition" || portail === "media" ? portail : undefined;
}

export function lirePortail(): Portail {
  if (typeof window === "undefined") return "media";
  const v = window.sessionStorage.getItem(STORAGE_KEY);
  return v === "edition" || v === "media" || v === "production" ? v : "media";
}

export function ecrirePortail(portail: Portail) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(STORAGE_KEY, portail);
}

/** Déduit le portail depuis l'URL, ou conserve le dernier portail visité. */
export function portailDepuisChemin(pathname: string): Portail | null {
  if (pathname === "/" || pathname.startsWith("/entreprise")) return null;
  if (pathname.startsWith("/media")) return "media";
  if (pathname.startsWith("/production")) return "production";
  if (
    pathname.startsWith("/edition") ||
    pathname.startsWith("/bibliotheque") ||
    pathname.startsWith("/reader") ||
    pathname === "/a-propos" ||
    pathname.startsWith("/a-propos/")
  ) {
    return "edition";
  }
  return null;
}
