import { useEffect, useRef } from 'react';
import {
  AD_NETWORK_CONFIG,
  isLiveAdSlotReady,
  type AdSlotConfig,
} from '../config/adConfig';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSlotProps {
  slot: AdSlotConfig;
  className?: string;
}

/**
 * Responsive, CLS-safe Google AdSense-compatible ad container.
 * - Never generates fake impressions, test clicks, or forced popups.
 * - Displays an explicit, clearly labeled placeholder during development.
 * - Activates the real <ins class="adsbygoogle"> unit only when valid
 *   non-placeholder Publisher & Ad Unit IDs are configured and enabled.
 */
export function AdSlot({ slot, className = '' }: AdSlotProps) {
  const pushedRef = useRef(false);
  const liveReady = isLiveAdSlotReady(slot);

  useEffect(() => {
    if (!liveReady || pushedRef.current) return;
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.adsbygoogle)) {
        window.adsbygoogle.push({});
        pushedRef.current = true;
      }
    } catch {
      // Fail quietly if an ad blocker or network rule blocks the ad loader
    }
  }, [liveReady]);

  return (
    <aside
      aria-label={`Advertisement slot ${slot.id}: ${slot.label}`}
      data-ad-slot-id={slot.id}
      data-ad-format={slot.format}
      data-ad-status={liveReady ? 'live-ready' : 'dev-placeholder'}
      className={`w-full select-none ${className}`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-3 px-1">
        <span className="text-[11px] font-medium tracking-wide text-slate-500">
          Advertisement
        </span>
        {(!liveReady || AD_NETWORK_CONFIG.showDevLabels) && (
          <span className="text-[11px] font-medium text-slate-500 tabular-nums">
            {slot.id}
            <span className="mx-1.5 text-slate-700" aria-hidden="true">·</span>
            {slot.format}
          </span>
        )}
      </div>

      {liveReady ? (
        <div
          className={`w-full overflow-hidden rounded-xl border border-slate-800/70 bg-[#090d1b] ${slot.reservedHeightClass}`}
        >
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: '100%' }}
            data-ad-client={AD_NETWORK_CONFIG.publisherId}
            data-ad-slot={slot.adUnitId}
            data-ad-format={slot.dataAdFormat}
            data-ad-layout={slot.dataAdLayout}
            data-ad-layout-key={slot.dataAdLayoutKey}
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div
          className={`flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-[#090d1b]/90 px-4 py-4 text-center transition-colors ${slot.reservedHeightClass}`}
        >
          <p className="text-xs font-semibold tracking-wide text-indigo-300">
            <span className="tabular-nums">{slot.id}</span>
            <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
            {slot.label}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Development Placeholder — Reserved for Google AdSense ({slot.sizeHint})
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-slate-500 tabular-nums break-all">
            client: {AD_NETWORK_CONFIG.publisherId} · unit: {slot.adUnitId}
          </p>
        </div>
      )}
    </aside>
  );
}
