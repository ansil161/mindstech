import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { getPublicRegionData, getPublicRegions } from '../api/regionApi';

const RegionContext = createContext();

/**
 * The region a visitor has explicitly chosen. Only an explicit choice is
 * stored; first-time visitors get one detected from where they are (below).
 * The old key (`mindstec_region`) also held defaults and stale picks from
 * before detection existed, so it is retired rather than migrated.
 */
const CHOICE_KEY = 'mindstec_region_choice';
const OLD_KEY = 'mindstec_region';

/** Global is not a database region, but it is always selectable. */
const GLOBAL_REGION = { name: 'Global', slug: 'global', sub_regions: [] };

const SOUTHEAST_ASIA_ZONES = [
  'Singapore', 'Kuala_Lumpur', 'Kuching', 'Jakarta', 'Pontianak', 'Makassar', 'Jayapura',
  'Bangkok', 'Ho_Chi_Minh', 'Saigon', 'Hanoi', 'Manila', 'Yangon', 'Rangoon', 'Phnom_Penh',
  'Vientiane', 'Brunei', 'Dili',
];
const MIDDLE_EAST_ZONES = [
  'Dubai', 'Muscat', 'Bahrain', 'Qatar', 'Riyadh', 'Kuwait', 'Baghdad', 'Amman', 'Beirut',
  'Damascus', 'Aden', 'Jerusalem', 'Gaza', 'Hebron', 'Tel_Aviv',
];
const INDIA_ZONES = ['Kolkata', 'Calcutta', 'Colombo', 'Kathmandu', 'Katmandu', 'Dhaka', 'Dacca', 'Thimphu'];

/**
 * Best guess at the visitor's region from the device's time zone, which the
 * browser exposes without a permission prompt or a network call. A visitor in
 * Dubai (Asia/Dubai) lands on Middle East, one in Johannesburg on Africa, and
 * so on; anywhere else gets Global. Egypt (Africa/Cairo) is served by the
 * Middle East team.
 */
function detectRegion() {
  let tz = '';
  try {
    tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return 'Global';
  }
  const [area, city = ''] = tz.split('/');
  if (tz === 'Africa/Cairo') return 'Middle East';
  if (area === 'Asia' && MIDDLE_EAST_ZONES.includes(city)) return 'Middle East';
  if (area === 'Asia' && INDIA_ZONES.includes(city)) return 'India';
  if (area === 'Asia' && SOUTHEAST_ASIA_ZONES.includes(city)) return 'Southeast Asia';
  if (area === 'Africa') return 'Africa';
  if (area === 'Europe') return 'Europe';
  return 'Global';
}

export const RegionProvider = ({ children }) => {
  const [region, setRegionState] = useState(() => {
    let stored = null;
    try {
      stored = localStorage.getItem(CHOICE_KEY);
      localStorage.removeItem(OLD_KEY);
    } catch {
      // Storage blocked: detect every visit instead.
    }
    // Regions renamed in Nov 2026; carry returning visitors over.
    const RENAMED = { 'South Asia': 'Southeast Asia', 'Hong Kong / China': 'Europe' };
    if (stored && RENAMED[stored]) stored = RENAMED[stored];
    return stored || detectRegion();
  });

  const [enabledPages, setEnabledPages] = useState(null);
  const [regionLoading, setRegionLoading] = useState(true);
  
  // NEW: Store all dynamic regions for Navbar
  const [allRegions, setAllRegions] = useState([]);

  // Fetch all regions on mount
  useEffect(() => {
    getPublicRegions().then(res => {
      // Never trust the shape here. A 2xx doesn't guarantee an array: DRF may
      // paginate ({ results: [...] }), and when the API isn't reachable the
      // dev server / SPA fallback answers with index.html, which resolves as a
      // *string* — .length passes the Navbar's truthiness check and .map then
      // throws, taking the whole page down via the router error boundary.
      const data = res?.data;
      const regions = Array.isArray(data)
        ? data
        : Array.isArray(data?.results)
          ? data.results
          : [];
      if (!Array.isArray(data) && !Array.isArray(data?.results)) {
        console.error('[RegionContext] Unexpected regions payload, falling back to []:', data);
      }
      // Global is the site-wide view rather than a database region, so it is
      // added here; without it a visitor who picked a region could not go back.
      const hasGlobal = regions.some((r) => r.slug === 'global' || r.name === 'Global');
      setAllRegions(hasGlobal ? regions : [GLOBAL_REGION, ...regions]);

      // If the currently stored region isn't in the list (e.g. they changed it in DB),
      // we might want to default to the first one, but let's leave that to the UI.
    }).catch(err => console.error("Failed to fetch regions", err));
  }, []);

  const setRegion = useCallback((r) => {
    const name = typeof r === 'object' ? r.name : r;
    setRegionState(name);
    try {
      localStorage.setItem(CHOICE_KEY, name);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }, []);

  // Helper to find region object by name from allRegions tree
  const findRegionInTree = (regions, targetName) => {
    for (const r of regions) {
      if (r.name === targetName || r.slug === targetName) return r;
      if (r.sub_regions && r.sub_regions.length > 0) {
        const found = findRegionInTree(r.sub_regions, targetName);
        if (found) return found;
      }
    }
    return null;
  };

  const currentRegionObj = findRegionInTree(allRegions, region);
  const regionSlug = currentRegionObj?.slug || region.toLowerCase().replace(/ \/ /g, '-').replace(/ /g, '-');

  // Fetch region data (including enabled_pages) whenever the slug changes
  useEffect(() => {
    let cancelled = false;
    // Global has no database record, and nothing region-gated is enabled for it.
    if (regionSlug === 'global') {
      setEnabledPages([]);
      setRegionLoading(false);
      return undefined;
    }
    setRegionLoading(true);

    getPublicRegionData(regionSlug)
      .then((res) => {
        if (!cancelled) {
          setEnabledPages(res.data.enabled_pages ?? []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('[RegionContext] Failed to load region data for slug:', regionSlug, err);
          // On error fall back to empty — guard will redirect gated pages
          setEnabledPages([]);
        }
      })
      .finally(() => {
        if (!cancelled) setRegionLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [regionSlug]);

  /**
   * Returns true if the given page key is enabled for the current region.
   * While loading, returns null so callers can distinguish "unknown" from false.
   */
  const isPageEnabled = useCallback(
    (pageKey) => {
      if (enabledPages === null) return null; // still loading
      return enabledPages.includes(pageKey);
    },
    [enabledPages],
  );

  return (
    <RegionContext.Provider
      value={{ region, setRegion, regionSlug, enabledPages, regionLoading, isPageEnabled, allRegions, currentRegionObj }}
    >
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = () => {
  const context = useContext(RegionContext);
  if (!context) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
};

export default RegionContext;
