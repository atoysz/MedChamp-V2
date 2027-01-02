import { type FormEvent, useEffect, useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

/**
 * Compact modal opened when the user clicks a 3D surface in "Drop Pin" mode.
 * Saves the exact raycast hit point (e.point) + Label + Clinical Note to localStorage.
 */
export function CustomPinModal() {
  const pendingPinDrop = useAnatoLabStore((s) => s.pendingPinDrop);
  const customPins = useAnatoLabStore((s) => s.customPins);
  const saveCustomPin = useAnatoLabStore((s) => s.saveCustomPin);
  const cancelPendingPinDrop = useAnatoLabStore((s) => s.cancelPendingPinDrop);

  const [label, setLabel] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (pendingPinDrop) {
      setLabel(pendingPinDrop.suggestedLabel || '');
      setNote('');
    }
  }, [pendingPinDrop]);

  if (!pendingPinDrop) return null;

  const nextNum = customPins.reduce((max, p) => Math.max(max, p.number), 0) + 1;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    saveCustomPin(label, note);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs">
      <div className="anatolab-glass w-full max-w-sm rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-2.5 dark:border-blue-300/12">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-600 font-mono text-xs font-bold text-white">
              #{nextNum}
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Add Surface Landmark Pin
              </h3>
              <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                ({pendingPinDrop.position.map((v) => v.toFixed(3)).join(', ')})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={cancelPendingPinDrop}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8"
            aria-label="Cancel pin placement"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-3 space-y-3">
          <div>
            <label
              htmlFor="custom-pin-label"
              className="mb-1 block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300"
            >
              Landmark Label
            </label>
            <input
              id="custom-pin-label"
              type="text"
              autoFocus
              required
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g. Calcarine sulcus, Pterion, Broca's area"
              className="w-full rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#4F86E8] focus:outline-none dark:border-blue-300/20 dark:bg-[#0B172B] dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="custom-pin-note"
              className="mb-1 block text-[11px] font-bold tracking-wide text-slate-600 uppercase dark:text-slate-300"
            >
              Clinical / MBBS Note
            </label>
            <textarea
              id="custom-pin-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Primary visual cortex (Brodmann 17); PCA occlusion spares macular pole..."
              className="w-full resize-none rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#4F86E8] focus:outline-none dark:border-blue-300/20 dark:bg-[#0B172B] dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={cancelPendingPinDrop}
              className="rounded-xl border border-slate-200/90 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-blue-300/18 dark:text-slate-300 dark:hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F86E8] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#3B73D9]"
            >
              <MapPin className="h-3.5 w-3.5" />
              Save Pin #{nextNum}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
