export type AdSlotFormat =
  | 'leaderboard'
  | 'horizontal'
  | 'in-feed'
  | 'in-article'
  | 'rectangle'
  | 'multiplex'
  | 'footer';

export interface AdSlotConfig {
  /** Unique slot identifier rendered clearly in development mode (AD-01 .. AD-20). */
  id: string;
  /** Human-readable description of where this slot lives on the page. */
  label: string;
  /** Section context for slot auditing. */
  section: string;
  /** Layout format controlling responsive min-height to prevent layout shifts (CLS). */
  format: AdSlotFormat;
  /** Placeholder Google AdSense Ad Unit ID (replace with your real 10-digit unit ID). */
  adUnitId: string;
  /** AdSense data-ad-format attribute value. */
  dataAdFormat: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'autorelaxed';
  /** Optional AdSense data-ad-layout attribute value for in-article/in-feed slots. */
  dataAdLayout?: 'in-article';
  /** Optional AdSense data-ad-layout-key placeholder for fluid in-feed units. */
  dataAdLayoutKey?: string;
  /** Friendly size reference displayed in development placeholder mode. */
  sizeHint: string;
  /** Reserved responsive container height classes to prevent Cumulative Layout Shift. */
  reservedHeightClass: string;
}

export interface AdNetworkConfig {
  /**
   * Keep false during development. Set true ONLY after replacing placeholder
   * publisherId and adUnitId values with approved Google AdSense IDs.
   */
  enabled: boolean;
  /** Supported network identifier. */
  network: 'google-adsense';
  /** Placeholder AdSense Publisher ID — replace with your real ca-pub-... ID. */
  publisherId: string;
  /** Displays explicit development labels while live ads are disabled. */
  showDevLabels: boolean;
  /** Toggle to allow optional policy-compliant AdSense Vignette/Interstitial hook (never forced). */
  allowNetworkInterstitial: boolean;
}

export interface OptionalInterstitialConfig {
  /** Must remain false unless explicitly configured via the ad network's native dashboard. */
  enabled: boolean;
  /** Only networks with policy-compliant native vignette/interstitial delivery are supported. */
  supportedNetworks: string[];
  /** Delivery trigger policy — never show on initial arrival or repeat aggressively. */
  triggerPolicy: string;
  /** Recommended minimum frequency cap per visitor session/interval. */
  frequencyCapNote: string;
  /** Placeholder ID for a future network-managed interstitial/vignette placement if applicable. */
  placeholderSlotId: string;
  /** Explanation shown in the static ad configuration summary. */
  complianceNote: string;
}

export const AD_NETWORK_CONFIG: AdNetworkConfig = {
  enabled: false,
  network: 'google-adsense',
  publisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
  showDevLabels: true,
  allowNetworkInterstitial: false,
};

export const OPTIONAL_INTERSTITIAL_CONFIG: OptionalInterstitialConfig = {
  enabled: false,
  supportedNetworks: ['Google AdSense Auto Ads (Vignette — network-managed only)'],
  triggerPolicy: 'Optional user-initiated page transitions only; never on load or repeated popups',
  frequencyCapNote: 'Network-enforced cap (minimum 1 per hour or stricter) — no custom popup loops',
  placeholderSlotId: 'ca-interstitial-OPTIONAL-000',
  complianceNote:
    'Because Earn Smart is a single-page static site, forced full-screen interstitial popups are disabled by default to preserve user experience and ad-network policy compliance. Enable native vignette ads solely inside your approved AdSense dashboard if desired.',
};

/**
 * 20 clearly identified, policy-safe, responsive AdSense-compatible placements.
 * Each slot uses reserved minimum heights so page layout does not jump when ads load.
 */
export const AD_SLOTS: Record<string, AdSlotConfig> = {
  'AD-01': {
    id: 'AD-01',
    label: 'Post-Hero Leaderboard',
    section: 'Hero',
    format: 'leaderboard',
    adUnitId: '0000000001',
    dataAdFormat: 'horizontal',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-02': {
    id: 'AD-02',
    label: 'Methods Intro Banner',
    section: 'Earning Methods',
    format: 'horizontal',
    adUnitId: '0000000002',
    dataAdFormat: 'auto',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-03': {
    id: 'AD-03',
    label: 'In-Feed Slot — Row 1 Left',
    section: 'After Freelancing',
    format: 'in-feed',
    adUnitId: '0000000003',
    dataAdFormat: 'fluid',
    dataAdLayoutKey: '-fb+5w+4e-db+86',
    sizeHint: 'Responsive Fluid In-Feed',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-04': {
    id: 'AD-04',
    label: 'In-Feed Slot — Row 1 Right',
    section: 'After YouTube Content Creation',
    format: 'rectangle',
    adUnitId: '0000000004',
    dataAdFormat: 'rectangle',
    sizeHint: 'Responsive 336×280 / 300×120',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-05': {
    id: 'AD-05',
    label: 'In-Feed Slot — Row 2 Left',
    section: 'After Affiliate Marketing',
    format: 'in-feed',
    adUnitId: '0000000005',
    dataAdFormat: 'fluid',
    dataAdLayoutKey: '-fb+5w+4e-db+86',
    sizeHint: 'Responsive Fluid In-Feed',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-06': {
    id: 'AD-06',
    label: 'In-Feed Slot — Row 2 Right',
    section: 'After Digital Products',
    format: 'rectangle',
    adUnitId: '0000000006',
    dataAdFormat: 'rectangle',
    sizeHint: 'Responsive 336×280 / 300×120',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-07': {
    id: 'AD-07',
    label: 'In-Feed Slot — Row 3 Left',
    section: 'After Blogging',
    format: 'in-feed',
    adUnitId: '0000000007',
    dataAdFormat: 'fluid',
    dataAdLayoutKey: '-fb+5w+4e-db+86',
    sizeHint: 'Responsive Fluid In-Feed',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-08': {
    id: 'AD-08',
    label: 'In-Feed Slot — Row 3 Right',
    section: 'After AI-based Digital Skills',
    format: 'horizontal',
    adUnitId: '0000000008',
    dataAdFormat: 'auto',
    sizeHint: 'Responsive Auto Banner',
    reservedHeightClass: 'min-h-[130px] sm:min-h-[120px]',
  },
  'AD-09': {
    id: 'AD-09',
    label: 'Pre-Selector Leaderboard',
    section: 'Quick Path Selector',
    format: 'leaderboard',
    adUnitId: '0000000009',
    dataAdFormat: 'horizontal',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-10': {
    id: 'AD-10',
    label: 'Post-Selector Left Unit',
    section: 'Quick Path Selector',
    format: 'in-article',
    adUnitId: '0000000010',
    dataAdFormat: 'fluid',
    dataAdLayout: 'in-article',
    sizeHint: 'Responsive In-Article (min 250px)',
    reservedHeightClass: 'min-h-[180px] sm:min-h-[250px]',
  },
  'AD-11': {
    id: 'AD-11',
    label: 'Post-Selector Right Unit',
    section: 'Quick Path Selector',
    format: 'rectangle',
    adUnitId: '0000000011',
    dataAdFormat: 'rectangle',
    sizeHint: 'Responsive 336×280 / 300×250',
    reservedHeightClass: 'min-h-[180px] sm:min-h-[250px]',
  },
  'AD-12': {
    id: 'AD-12',
    label: 'Beginner Guide Intro Banner',
    section: 'Beginner Guide',
    format: 'horizontal',
    adUnitId: '0000000012',
    dataAdFormat: 'auto',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-13': {
    id: 'AD-13',
    label: 'Beginner Guide Mid-Break',
    section: 'Between Steps 03 and 04',
    format: 'in-article',
    adUnitId: '0000000013',
    dataAdFormat: 'fluid',
    dataAdLayout: 'in-article',
    sizeHint: 'Responsive In-Article',
    reservedHeightClass: 'min-h-[120px] sm:min-h-[140px]',
  },
  'AD-14': {
    id: 'AD-14',
    label: 'Post-Guide Left Unit',
    section: 'After Beginner Guide',
    format: 'rectangle',
    adUnitId: '0000000014',
    dataAdFormat: 'rectangle',
    sizeHint: 'Responsive 300×250 / 336×280',
    reservedHeightClass: 'min-h-[180px] sm:min-h-[250px]',
  },
  'AD-15': {
    id: 'AD-15',
    label: 'Post-Guide Right Unit',
    section: 'After Beginner Guide',
    format: 'rectangle',
    adUnitId: '0000000015',
    dataAdFormat: 'rectangle',
    sizeHint: 'Responsive 300×250 / 336×280',
    reservedHeightClass: 'min-h-[180px] sm:min-h-[250px]',
  },
  'AD-16': {
    id: 'AD-16',
    label: 'Pre-FAQ Leaderboard',
    section: 'FAQ',
    format: 'leaderboard',
    adUnitId: '0000000016',
    dataAdFormat: 'horizontal',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-17': {
    id: 'AD-17',
    label: 'Mid-FAQ In-Article Slot',
    section: 'Between FAQ 3 and 4',
    format: 'in-article',
    adUnitId: '0000000017',
    dataAdFormat: 'fluid',
    dataAdLayout: 'in-article',
    sizeHint: 'Responsive In-Article',
    reservedHeightClass: 'min-h-[110px] sm:min-h-[120px]',
  },
  'AD-18': {
    id: 'AD-18',
    label: 'Post-FAQ Banner',
    section: 'After FAQ',
    format: 'horizontal',
    adUnitId: '0000000018',
    dataAdFormat: 'auto',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
  'AD-19': {
    id: 'AD-19',
    label: 'Pre-Footer Multiplex Unit',
    section: 'Before Footer',
    format: 'multiplex',
    adUnitId: '0000000019',
    dataAdFormat: 'autorelaxed',
    sizeHint: 'Responsive Multiplex Grid',
    reservedHeightClass: 'min-h-[200px] sm:min-h-[240px]',
  },
  'AD-20': {
    id: 'AD-20',
    label: 'Footer Top Static Banner',
    section: 'Footer',
    format: 'footer',
    adUnitId: '0000000020',
    dataAdFormat: 'horizontal',
    sizeHint: 'Responsive 728×90 / 320×100',
    reservedHeightClass: 'min-h-[100px] sm:min-h-[90px]',
  },
};

export const AD_SLOT_LIST: AdSlotConfig[] = Object.values(AD_SLOTS);

export function isPlaceholderPublisherId(publisherId: string): boolean {
  return !publisherId || publisherId.includes('XXXX') || !publisherId.startsWith('ca-pub-');
}

export function isPlaceholderUnitId(adUnitId: string): boolean {
  return !adUnitId || /^0{6,}\d+$/.test(adUnitId);
}

/**
 * Returns true only when live AdSense mode is intentionally enabled with valid,
 * non-placeholder Publisher and Ad Unit IDs. Prevents accidental live requests
 * or fake impressions during development.
 */
export function isLiveAdSlotReady(slot: AdSlotConfig): boolean {
  return (
    AD_NETWORK_CONFIG.enabled &&
    !isPlaceholderPublisherId(AD_NETWORK_CONFIG.publisherId) &&
    !isPlaceholderUnitId(slot.adUnitId)
  );
}
