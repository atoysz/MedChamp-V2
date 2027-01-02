import { useEffect } from 'react';
import { ExternalLink, Info, ShieldCheck, X } from 'lucide-react';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';

/**
 * Unobtrusive "3D Credits" footer button & CC BY-SA 4.0 attribution modal
 * crediting Z-Anatomy / BodyParts3D (DBCLS) and CIT168 / HCP1065 imaging atlases.
 */
export function CreditsModal() {
  const open = useAnatoLabStore((s) => s.creditsModalOpen);
  const setOpen = useAnatoLabStore((s) => s.setCreditsModalOpen);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  return (
    <>
      {/* Clean subtle footer trigger (only on 2xl where horizontal clearance never collides with bottom toolbar) */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden 2xl:block 2xl:bottom-4 2xl:left-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="anatolab-glass pointer-events-auto inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 transition hover:border-[#4F86E8]/40 hover:text-[#4F86E8] dark:text-slate-400 dark:hover:text-blue-300"
          title="3D Anatomy Credits & CC BY-SA 4.0 Attribution"
        >
          <Info className="h-3.5 w-3.5 text-[#4F86E8]" />
          <span>3D Credits</span>
        </button>
      </div>

      {/* Attribution Modal */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="3D Anatomy Credits and Licensing"
            onClick={(e) => e.stopPropagation()}
            className="anatolab-glass w-full max-w-md rounded-2xl p-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3 dark:border-blue-300/12">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F86E8]/14 text-[#4F86E8]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    3D Anatomy Credits &amp; Licensing
                  </h2>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Open-source medical meshes &amp; neuroimaging atlases
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8"
                aria-label="Close 3D Credits"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3.5 space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3 dark:border-blue-300/15 dark:bg-[#0C1A31]/75">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">
                    Z-Anatomy / BodyParts3D (DBCLS)
                  </span>
                  <span className="rounded-full bg-[#4F86E8]/14 px-2 py-0.5 font-mono text-[10px] font-bold text-[#3B73D9] dark:text-blue-200">
                    CC BY-SA 4.0
                  </span>
                </div>
                <p className="mt-1 text-[11px]">
                  High-detail 437-structure neuroanatomy mesh derived from Z-Anatomy and BodyParts3D
                  (Database Center for Life Science, Japan), licensed under Creative Commons
                  Attribution-ShareAlike 4.0 International (CC BY-SA 4.0).
                </p>
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#4F86E8] hover:underline"
                >
                  <span>View CC BY-SA 4.0 License</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-white/75 p-3 dark:border-blue-300/15 dark:bg-[#0C1A31]/75">
                <div className="font-bold text-slate-900 dark:text-white">
                  Open Neuroimaging &amp; Tractography Atlases
                </div>
                <ul className="mt-1.5 space-y-1 text-[11px]">
                  <li>
                    <strong className="text-slate-800 dark:text-slate-100">CIT168</strong> — Subcortical
                    deep grey matter &amp; nuclei probabilistic atlas (Caltech / Pauli et al.).
                  </li>
                  <li>
                    <strong className="text-slate-800 dark:text-slate-100">HCP1065</strong> — Human
                    Connectome Project population-averaged white-matter tractography atlas (Yeh et al.).
                  </li>
                  <li>
                    <strong className="text-slate-800 dark:text-slate-100">TA2</strong> — Terminologia
                    Anatomica (2nd Edition) anatomical hierarchy paths.
                  </li>
                </ul>
              </div>

              <p className="text-[10px] text-slate-400 dark:text-slate-500">
                AnatoLab is built for MBBS educational revision only and is not intended for
                clinical diagnosis or surgical navigation.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
