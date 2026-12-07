import type {AppRoute} from '../types/research.ts';

export const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/chapter/1',
  '/chapter/2',
  '/chapter/3',
  '/chapter/4',
  '/chapter/5',
  '/references',
  '/team',
  '/admin',
];

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/hero_server_rack_1796672225718.jpg': '/images/hero-server-rack.jpg',
  '/src/assets/images/timeline_silicon_wafer_1796672224854.jpg': '/images/silicon-wafer.jpg',
  '/src/assets/images/physics_die_heatsink_1796672224695.jpg': '/images/physics-heatsink.jpg',
  '/src/assets/images/datacenter_cooling_corridor_1796672225779.jpg': '/images/datacenter-corridor.jpg',
  '/src/assets/images/gpu_tpu_accelerator_1796672224917.jpg': '/images/gpu-tpu-accelerator.jpg',
  '/src/assets/images/academic_research_cover_1796679958448.jpg': '/images/academic-research-cover.jpg',
  '/src/assets/images/datacenter_ai_clusters_1796679959566.jpg': '/images/datacenter-ai-clusters.jpg',
  '/src/assets/images/quantum_leakage_diagram_1796679959631.jpg': '/images/quantum-leakage-diagram.jpg',
};

/**
 * Returns the configured Vite base path without a trailing slash (e.g., "" or "/Research-team").
 */
export function getBasePath(): string {
  const configured = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  if (configured && configured !== '/' && configured !== '.') {
    return configured;
  }

  // Auto-detect GitHub Pages project subpath if BASE_URL wasn't injected
  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
    const firstSeg = window.location.pathname.split('/').filter(Boolean)[0];
    if (firstSeg && !(VALID_ROUTES as readonly string[]).includes(`/${firstSeg}`)) {
      return `/${firstSeg}`;
    }
  }
  return '';
}

/**
 * Strips the deployment base path (e.g., /Research-team) from any pathname.
 */
export function stripBasePath(pathname: string): string {
  const base = getBasePath();
  let stripped = pathname;
  if (base && (stripped === base || stripped.startsWith(`${base}/`))) {
    stripped = stripped.slice(base.length) || '/';
  }
  // Fallback if hosted under any repo prefix like /Research-team/admin
  for (const route of VALID_ROUTES) {
    if (route !== '/' && (stripped === route || stripped.endsWith(route))) {
      return route;
    }
  }
  const clean = stripped.replace(/\/+$/, '') || '/';
  return clean;
}

export function normalizeRoute(pathname: string, hash?: string, search?: string): AppRoute {
  // Check ?p=/admin redirect parameter from GitHub Pages 404.html
  if (search) {
    const params = new URLSearchParams(search);
    const redirected = params.get('p');
    if (redirected) {
      const cleanRedirected = redirected.split('?')[0].replace(/\/+$/, '') || '/';
      if ((VALID_ROUTES as readonly string[]).includes(cleanRedirected)) {
        return cleanRedirected as AppRoute;
      }
    }
  }

  // Support hash routing (e.g. #/admin or #/chapter/1)
  if (hash && hash.startsWith('#/')) {
    const cleanHashRoute = hash.slice(1).split('?')[0].replace(/\/+$/, '') || '/';
    if ((VALID_ROUTES as readonly string[]).includes(cleanHashRoute)) {
      return cleanHashRoute as AppRoute;
    }
  }

  const clean = stripBasePath(pathname);
  return (VALID_ROUTES as readonly string[]).includes(clean) ? (clean as AppRoute) : '/';
}

export function buildRouteHref(route: AppRoute, hash?: string): string {
  const base = getBasePath();
  const fullPath = `${base}${route === '/' ? '/' : route}`;
  return hash ? `${fullPath}#${hash}` : fullPath;
}

export function resolveAssetUrl(url: string): string {
  if (!url) return '';
  if (/^(https?:|data:|blob:)/i.test(url)) return url;

  const mapped = LEGACY_ASSET_MAP[url] || url;
  const base = getBasePath();

  if (mapped.startsWith('/')) {
    return `${base}${mapped}`;
  }
  return `${base}/${mapped}`;
}
