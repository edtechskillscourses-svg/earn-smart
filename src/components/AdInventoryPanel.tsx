import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  AD_NETWORK_CONFIG,
  AD_SLOT_LIST,
  OPTIONAL_INTERSTITIAL_CONFIG,
} from '../config/adConfig';

export function AdInventoryPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-slate-800/80 pt-8">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="ad-inventory-panel"
        className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <div>
          <span className="block text-xs font-semibold tracking-wide text-slate-300">
            Ad Placement Configuration &amp; Inventory (20 Slots)
          </span>
          <span className="mt-0.5 block text-xs text-slate-500">
            Mode: {AD_NETWORK_CONFIG.enabled ? 'Live AdSense' : 'Development Placeholders Only'}
            <span className="mx-1.5 text-slate-700" aria-hidden="true">·</span>
            Publisher ID: <span className="font-mono">{AD_NETWORK_CONFIG.publisherId}</span>
            <span className="mx-1.5 text-slate-700" aria-hidden="true">·</span>
            Interstitial: {OPTIONAL_INTERSTITIAL_CONFIG.enabled ? 'Network-Managed' : 'Disabled'}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-indigo-300 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id="ad-inventory-panel" className="mt-5 space-y-6">
          <div className="grid gap-6 border-y border-slate-800/80 py-5 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                Google AdSense Placeholder Settings
              </h4>
              <dl className="mt-2.5 space-y-1.5 text-xs text-slate-400">
                <div className="flex flex-wrap justify-between gap-2">
                  <dt>Network</dt>
                  <dd className="font-mono text-slate-200">{AD_NETWORK_CONFIG.network}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt>Publisher ID</dt>
                  <dd className="font-mono text-slate-200">{AD_NETWORK_CONFIG.publisherId}</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt>Active Placements</dt>
                  <dd className="text-slate-200 tabular-nums">{AD_SLOT_LIST.length} responsive units</dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt>Fake Impressions / Auto Clicks</dt>
                  <dd className="text-slate-200">Disabled (none generated)</dd>
                </div>
              </dl>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-indigo-300">
                Optional Interstitial Integration Point
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {OPTIONAL_INTERSTITIAL_CONFIG.complianceNote}
              </p>
              <p className="mt-2 font-mono text-[11px] text-slate-500">
                Placeholder ID: {OPTIONAL_INTERSTITIAL_CONFIG.placeholderSlotId}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2.5 pr-4 font-semibold">Slot ID</th>
                  <th className="py-2.5 pr-4 font-semibold">Placement</th>
                  <th className="py-2.5 pr-4 font-semibold">Section</th>
                  <th className="py-2.5 pr-4 font-semibold">Format</th>
                  <th className="py-2.5 font-semibold">Unit ID Placeholder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {AD_SLOT_LIST.map((slot) => (
                  <tr key={slot.id}>
                    <td className="py-2 pr-4 font-mono font-semibold text-indigo-300 tabular-nums">
                      {slot.id}
                    </td>
                    <td className="py-2 pr-4">{slot.label}</td>
                    <td className="py-2 pr-4 text-slate-400">{slot.section}</td>
                    <td className="py-2 pr-4 text-slate-400">{slot.format}</td>
                    <td className="py-2 font-mono text-slate-400 tabular-nums">{slot.adUnitId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
