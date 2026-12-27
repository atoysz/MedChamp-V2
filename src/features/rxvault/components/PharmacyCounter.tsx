import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Baby,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  HeartPulse,
  Pill,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { COUNTER_CASES } from '../data/cases';
import { DRUGS } from '../data/drugs';
import type {
  CaseAttemptRecord,
  CounterCase,
  DrugEntry,
  GradeResult,
  GradeVerdict,
  RxRoute,
  SafetyAlertKind,
  SelectedRxItem,
} from '../types';
import { gradeRx } from '../utils/grader';
import { DrugDetailModal } from './DrugDetailModal';

const ROUTES: readonly RxRoute[] = ['PO', 'IV', 'IM', 'PR', 'Neb', 'SL', 'SC'];
const VALID_ROUTE_SET = new Set<string>(ROUTES);
const RXVAULT_COUNTER_DRAFT_KEY = 'rxvault_counter_draft_v1';

interface CounterDraftState {
  caseIndex: number;
  itemsByCase: Record<string, SelectedRxItem[]>;
}

function loadCounterDraft(fallbackCaseIndex: number): CounterDraftState {
  const safeFallback = Math.max(
    0,
    Math.min(COUNTER_CASES.length - 1, fallbackCaseIndex),
  );
  if (typeof window === 'undefined') {
    return { caseIndex: safeFallback, itemsByCase: {} };
  }
  try {
    const raw = window.sessionStorage.getItem(RXVAULT_COUNTER_DRAFT_KEY);
    if (!raw) return { caseIndex: safeFallback, itemsByCase: {} };
    const parsed = JSON.parse(raw) as {
      caseIndex?: unknown;
      itemsByCase?: Record<string, unknown>;
    };
    const caseIndex =
      typeof parsed.caseIndex === 'number' &&
      Number.isInteger(parsed.caseIndex) &&
      parsed.caseIndex >= 0 &&
      parsed.caseIndex < COUNTER_CASES.length
        ? parsed.caseIndex
        : safeFallback;

    const itemsByCase: Record<string, SelectedRxItem[]> = {};
    if (parsed.itemsByCase && typeof parsed.itemsByCase === 'object') {
      for (const [cid, list] of Object.entries(parsed.itemsByCase)) {
        if (!Array.isArray(list)) continue;
        const clean = list.filter(
          (entry): entry is SelectedRxItem =>
            Boolean(entry) &&
            typeof entry === 'object' &&
            typeof (entry as SelectedRxItem).drugId === 'string' &&
            VALID_ROUTE_SET.has(String((entry as SelectedRxItem).route)),
        );
        if (clean.length > 0) {
          itemsByCase[cid] = clean;
        }
      }
    }
    return { caseIndex, itemsByCase };
  } catch {
    return { caseIndex: safeFallback, itemsByCase: {} };
  }
}

const ALERT_KIND_LABELS: Record<SafetyAlertKind, string> = {
  ALLERGY: 'Allergy Alert',
  DDI: 'Drug Interaction (DDI)',
  CONTRAINDICATION: 'Contraindication',
  WRONG_ROUTE: 'Wrong Route',
  PREGNANCY: 'Pregnancy Risk',
  PEDIATRIC: 'Pediatric Safety',
};

const VERDICT_META: Record<
  GradeVerdict,
  {
    label: string;
    subtitle: string;
    bannerClass: string;
    badgeClass: string;
    icon: typeof ShieldCheck;
  }
> = {
  SAFE_OPTIMAL: {
    label: 'Safe & Optimal',
    subtitle: 'First-line therapy selected safely with appropriate route.',
    bannerClass:
      'border-emerald-500/35 bg-emerald-50/90 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-500/12 dark:text-emerald-100',
    badgeClass:
      'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950',
    icon: ShieldCheck,
  },
  SUBOPTIMAL: {
    label: 'Suboptimal Prescription',
    subtitle: 'No critical harm triggered, but key first-line therapy or safety optimization was missed.',
    bannerClass:
      'border-amber-500/35 bg-amber-50/90 text-amber-950 dark:border-amber-400/35 dark:bg-amber-500/12 dark:text-amber-100',
    badgeClass: 'bg-amber-500 text-slate-950',
    icon: AlertTriangle,
  },
  DANGEROUS_ERROR: {
    label: 'Dangerous Prescribing Error',
    subtitle: 'A high-risk safety trap was triggered — review the safety alerts immediately.',
    bannerClass:
      'border-rose-500/40 bg-rose-50/90 text-rose-950 dark:border-rose-400/40 dark:bg-rose-500/15 dark:text-rose-100',
    badgeClass: 'bg-rose-600 text-white',
    icon: AlertOctagon,
  },
};

function isRealAllergy(allergies: string[]): boolean {
  if (allergies.length === 0) return false;
  return allergies.some(
    (entry) =>
      !entry.toLowerCase().startsWith('nkda') &&
      entry.toLowerCase() !== 'none' &&
      entry.toLowerCase() !== 'unknown',
  );
}

function getTargetFirstLineDrugIds(
  caseData: CounterCase,
  drugMap: ReadonlyMap<string, DrugEntry>,
): string[] {
  const ids = new Set<string>();
  for (const slot of caseData.requiredSlots) {
    for (const option of slot.options) {
      if (drugMap.has(option.drugId)) {
        ids.add(option.drugId);
      }
    }
  }
  return Array.from(ids);
}

export interface PharmacyCounterProps {
  drugs?: readonly DrugEntry[];
  initialCaseIndex?: number;
  weakDrugIds?: Set<string>;
  caseAttempts?: Record<string, CaseAttemptRecord>;
  onToggleWeak?: (drugId: string) => void;
  onRecordAttempt?: (result: GradeResult, autoWeakDrugIds: string[]) => string[];
}

export function PharmacyCounter({
  drugs = DRUGS,
  initialCaseIndex = 0,
  weakDrugIds: controlledWeakIds,
  caseAttempts,
  onToggleWeak: controlledToggleWeak,
  onRecordAttempt,
}: PharmacyCounterProps = {}) {
  const initialDraft = useMemo(
    () => loadCounterDraft(initialCaseIndex),
    [initialCaseIndex],
  );
  const [caseIndex, setCaseIndex] = useState(initialDraft.caseIndex);
  const [draftItemsByCase, setDraftItemsByCase] = useState<
    Record<string, SelectedRxItem[]>
  >(initialDraft.itemsByCase);
  const [drugQuery, setDrugQuery] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [autoAddedWeakIds, setAutoAddedWeakIds] = useState<string[]>([]);
  const [sessionVerdicts, setSessionVerdicts] = useState<
    Record<string, GradeVerdict>
  >({});
  const [modalDrug, setModalDrug] = useState<DrugEntry | null>(null);
  const [localWeakDrugIds, setLocalWeakDrugIds] = useState<Set<string>>(
    () => new Set(),
  );

  const weakDrugIds = controlledWeakIds ?? localWeakDrugIds;
  const drugMap = useMemo(
    () => new Map<string, DrugEntry>(drugs.map((d) => [d.id, d])),
    [drugs],
  );

  const resultRef = useRef<HTMLDivElement | null>(null);
  const pickerRef = useRef<HTMLDivElement | null>(null);
  const currentCase = COUNTER_CASES[caseIndex];
  const totalCases = COUNTER_CASES.length;
  const selectedItems = draftItemsByCase[currentCase.id] ?? [];

  const setSelectedItems = (
    updater:
      | SelectedRxItem[]
      | ((prev: SelectedRxItem[]) => SelectedRxItem[]),
  ) => {
    setDraftItemsByCase((prev) => {
      const current = prev[currentCase.id] ?? [];
      const nextList =
        typeof updater === 'function' ? updater(current) : updater;
      if (nextList.length === 0) {
        if (!(currentCase.id in prev)) return prev;
        const copy = { ...prev };
        delete copy[currentCase.id];
        return copy;
      }
      return { ...prev, [currentCase.id]: nextList };
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(
        RXVAULT_COUNTER_DRAFT_KEY,
        JSON.stringify({ caseIndex, itemsByCase: draftItemsByCase }),
      );
    } catch {
      // Ignore restricted storage environments
    }
  }, [caseIndex, draftItemsByCase]);

  useEffect(() => {
    if (!isPickerOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsPickerOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPickerOpen(false);
      }
    };
    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isPickerOpen]);

  const filteredFormulary = useMemo(() => {
    const q = drugQuery.trim().toLowerCase();
    if (!q) return drugs;
    return drugs.filter(
      (drug) =>
        drug.genericName.toLowerCase().includes(q) ||
        drug.class.toLowerCase().includes(q) ||
        drug.systems.some((s) => s.toLowerCase().includes(q)) ||
        (drug.brandExamples ?? []).some((b) => b.toLowerCase().includes(q)),
    );
  }, [drugs, drugQuery]);

  const switchCase = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(totalCases - 1, nextIndex));
    setCaseIndex(clamped);
    setDrugQuery('');
    setIsPickerOpen(false);
    setResult(null);
    setAutoAddedWeakIds([]);
  };

  const addDrugToPad = (drugId: string) => {
    setSelectedItems((prev) => {
      if (prev.some((item) => item.drugId === drugId)) {
        return prev;
      }
      return [...prev, { drugId, route: 'PO' }];
    });
    setDrugQuery('');
    setIsPickerOpen(false);
    setResult(null);
  };

  const updateItemRoute = (drugId: string, route: RxRoute) => {
    setSelectedItems((prev) =>
      prev.map((item) =>
        item.drugId === drugId ? { ...item, route } : item,
      ),
    );
    setResult(null);
  };

  const removeItem = (drugId: string) => {
    setSelectedItems((prev) => prev.filter((item) => item.drugId !== drugId));
    setResult(null);
  };

  const handleDispense = () => {
    if (selectedItems.length === 0) return;
    const graded = gradeRx(
      currentCase,
      {
        caseId: currentCase.id,
        items: selectedItems,
        submittedAt: new Date().toISOString(),
      },
      drugs,
    );
    setResult(graded);
    setSessionVerdicts((prev) => ({
      ...prev,
      [currentCase.id]: graded.verdict,
    }));
    if (onRecordAttempt) {
      const targetIds = getTargetFirstLineDrugIds(currentCase, drugMap);
      const added = onRecordAttempt(graded, targetIds);
      setAutoAddedWeakIds(added);
    } else {
      setAutoAddedWeakIds([]);
    }
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleRetry = () => {
    setSelectedItems([]);
    setResult(null);
    setAutoAddedWeakIds([]);
    setDrugQuery('');
  };

  const handleToggleWeak = (drugId: string) => {
    if (controlledToggleWeak) {
      controlledToggleWeak(drugId);
      return;
    }
    setLocalWeakDrugIds((prev) => {
      const next = new Set(prev);
      if (next.has(drugId)) {
        next.delete(drugId);
      } else {
        next.add(drugId);
      }
      return next;
    });
  };

  const mergedVerdicts: Record<string, GradeVerdict> = { ...sessionVerdicts };
  if (caseAttempts) {
    for (const [id, attempt] of Object.entries(caseAttempts)) {
      if (!mergedVerdicts[id]) {
        mergedVerdicts[id] = attempt.lastVerdict;
      }
    }
  }
  const hasAllergyAlert = isRealAllergy(currentCase.patient.allergies);
  const completedCount = Object.keys(mergedVerdicts).length;
  const progressPercent = Math.round(((caseIndex + 1) / totalCases) * 100);

  return (
    <section aria-label="Pharmacy Counter Simulator" className="space-y-4">
      {/* Case Selector & Progress Bar */}
      <div className="mc-card rounded-2xl p-4 sm:p-5 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF]">
              Case {caseIndex + 1} of {totalCases}
            </span>
            <span className="inline-flex items-center rounded-full mc-pill-sky px-2.5 py-0.5 text-[11px] font-semibold">
              {currentCase.system}
            </span>
            <span className="inline-flex items-center rounded-full border border-[#C7DDF6] bg-[#F5FAFF] px-2.5 py-0.5 text-[11px] font-medium text-[#3C587A] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2]">
              {currentCase.difficulty}
            </span>
            {completedCount > 0 && (
              <span className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                · {completedCount}/{totalCases} attempted
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => switchCase(caseIndex - 1)}
              disabled={caseIndex === 0}
              aria-label="Previous case"
              className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-3 py-1.5 text-xs font-semibold text-[#3C587A] transition-colors hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => switchCase(caseIndex + 1)}
              disabled={caseIndex === totalCases - 1}
              aria-label="Next case"
              className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-3 py-1.5 text-xs font-semibold text-[#3C587A] transition-colors hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Linear progress bar */}
        <div
          aria-hidden="true"
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EAF3FE] dark:bg-[#0E1B30]"
        >
          <div
            className="h-full rounded-full bg-[#4F86E8] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Balanced case jump grid on mobile (2 rows of 5) and compact strip on sm+ */}
        <div
          role="tablist"
          aria-label="Select case"
          className="mt-3 grid grid-cols-5 gap-2 sm:flex sm:flex-wrap"
        >
          {COUNTER_CASES.map((c, idx) => {
            const isCurrent = idx === caseIndex;
            const status = mergedVerdicts[c.id];
            let statusDot = '';
            if (status === 'SAFE_OPTIMAL') statusDot = 'bg-emerald-500';
            else if (status === 'SUBOPTIMAL') statusDot = 'bg-amber-500';
            else if (status === 'DANGEROUS_ERROR') statusDot = 'bg-rose-500';

            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                title={`Case ${c.caseNumber}: ${c.title}`}
                onClick={() => switchCase(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    switchCase((idx + 1) % totalCases);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    switchCase((idx - 1 + totalCases) % totalCases);
                  }
                }}
                className={`relative inline-flex min-h-10 cursor-pointer items-center justify-center rounded-xl border px-2 text-xs font-semibold tabular-nums transition-colors sm:min-h-9 sm:min-w-9 ${
                  isCurrent
                    ? 'border-[#376ED4] mc-btn-primary'
                    : 'border-[#C7DDF6] bg-[#F5FAFF] text-[#3C587A] hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]'
                }`}
              >
                {c.caseNumber}
                {statusDot && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 right-1 h-2 w-2 rounded-full ring-2 ring-white dark:ring-[#122138] ${statusDot}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-column clinical workspace on desktop, stacked mobile-first */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* PATIENT CHART CARD */}
        <article className="mc-card rounded-2xl p-4 sm:p-5 lg:col-span-7">
          {/* Patient header */}
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#D2E4F8] pb-3 dark:border-[#26416B]">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                Patient Chart
              </div>
              <h2 className="mt-1 text-lg font-bold tracking-tight text-[#13294B] dark:text-[#EDF4FF]">
                {currentCase.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full border border-[#C7DDF6] bg-[#F5FAFF] px-2.5 py-1 text-xs font-semibold text-[#13294B] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#EDF4FF]">
                {currentCase.patient.age} y/o{' '}
                {currentCase.patient.sex === 'M' ? 'Male' : 'Female'}
              </span>
              {currentCase.patient.weightKg !== undefined && (
                <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/20 dark:text-amber-200">
                  Pediatric · {currentCase.patient.weightKg} kg
                </span>
              )}
              {currentCase.patient.isPregnant && (
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/12 px-2.5 py-1 text-xs font-semibold text-rose-700 dark:border-rose-400/30 dark:bg-rose-500/20 dark:text-rose-200">
                  <Baby className="h-3.5 w-3.5" aria-hidden="true" />
                  {currentCase.patient.pregnancyNote ?? 'Pregnant'}
                </span>
              )}
            </div>
          </div>

          {/* Chief Complaint & Vignette */}
          <div className="mt-3.5 space-y-2.5">
            <div className="rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] px-3.5 py-2.5 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
              <span className="text-[10px] font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                Chief Complaint
              </span>
              <p className="mt-0.5 text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                {currentCase.chiefComplaint}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#3C587A] dark:text-[#C2D6F2]">
              {currentCase.vignette}
            </p>
          </div>

          {/* Vitals */}
          <div className="mt-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
              <HeartPulse className="h-3.5 w-3.5 text-[#4F86E8] dark:text-[#82B8FF]" aria-hidden="true" />
              Vital Signs
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                { label: 'BP', value: currentCase.patient.vitals.bp },
                { label: 'HR', value: currentCase.patient.vitals.hr },
                { label: 'RR', value: currentCase.patient.vitals.rr },
                { label: 'Temp', value: currentCase.patient.vitals.temp },
                { label: 'SpO2', value: currentCase.patient.vitals.spo2 },
              ].map((vital) => (
                <div
                  key={vital.label}
                  className="rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] px-2.5 py-2 dark:border-[#26416B] dark:bg-[#0E1B30]/80"
                >
                  <div className="text-[10px] font-semibold text-[#4C688C] uppercase dark:text-[#96B2D6]">
                    {vital.label}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold tabular-nums text-[#13294B] dark:text-[#EDF4FF]">
                    {vital.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Bedside Labs / Investigations if present */}
            {currentCase.patient.labs &&
              Object.keys(currentCase.patient.labs).length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {Object.entries(currentCase.patient.labs).map(([k, v]) => (
                    <span
                      key={k}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#C7DDF6] bg-[#F5FAFF] px-2.5 py-1 text-[11px] text-[#3C587A] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2]"
                    >
                      <Activity
                        className="h-3 w-3 text-[#4F86E8] dark:text-[#82B8FF]"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-[#13294B] dark:text-[#EDF4FF]">{k}:</span> {v}
                    </span>
                  ))}
                </div>
              )}
          </div>

          {/* Allergies (Highlighted Safety Banner) */}
          <div className="mt-4 space-y-2.5">
            <div
              className={`rounded-xl border px-3.5 py-2.5 ${
                hasAllergyAlert
                  ? 'border-rose-500/40 bg-rose-50/90 dark:border-rose-400/40 dark:bg-rose-500/15'
                  : 'border-emerald-500/25 bg-emerald-50/60 dark:border-emerald-400/25 dark:bg-emerald-500/10'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase">
                <ShieldAlert
                  className={`h-3.5 w-3.5 ${
                    hasAllergyAlert
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={
                    hasAllergyAlert
                      ? 'text-rose-700 dark:text-rose-300'
                      : 'text-emerald-700 dark:text-emerald-300'
                  }
                >
                  Allergies
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {currentCase.patient.allergies.map((allergy) => (
                  <span
                    key={allergy}
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      hasAllergyAlert
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-600/15 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200'
                    }`}
                  >
                    {allergy}
                  </span>
                ))}
              </div>
            </div>

            {/* Current Meds + Comorbidities */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-500/25 bg-amber-50/50 p-3 dark:border-amber-400/20 dark:bg-amber-500/8">
                <div className="text-[11px] font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                  Current Medications
                </div>
                <ul className="mt-1.5 space-y-1">
                  {currentCase.patient.currentMeds.map((med) => (
                    <li
                      key={med}
                      className="text-xs font-medium text-slate-800 dark:text-slate-100"
                    >
                      • {med}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
                <div className="text-[11px] font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                  Comorbidities / Status
                </div>
                <ul className="mt-1.5 space-y-1">
                  {currentCase.patient.comorbidities.map((cond) => (
                    <li
                      key={cond}
                      className="text-xs font-medium text-[#13294B] dark:text-[#EDF4FF]"
                    >
                      • {cond}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>

        {/* RX PAD */}
        <aside className="mc-card flex flex-col rounded-2xl p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#D2E4F8] pb-3 dark:border-[#26416B]">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-[#82B8FF]">
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                Rx Pad
              </div>
              <p className="mt-0.5 text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                Add 1 or more drugs and select the exact route.
              </p>
            </div>
            {selectedItems.length > 0 && (
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-9 shrink-0 cursor-pointer items-center rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] px-3 text-xs font-semibold text-[#3C587A] transition-colors hover:border-rose-500/40 hover:text-rose-600 dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-rose-300"
              >
                Clear pad
              </button>
            )}
          </div>

          {/* Searchable Drug Picker */}
          <div ref={pickerRef} className="relative mt-3.5">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4C688C] dark:text-[#96B2D6]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={drugQuery}
              onFocus={() => setIsPickerOpen(true)}
              onChange={(e) => {
                setDrugQuery(e.target.value);
                setIsPickerOpen(true);
              }}
              placeholder="Add drug (e.g. Azithromycin, Adrenaline, Lorazepam)..."
              aria-label="Search formulary to add drug to Rx Pad"
              className="min-h-11 w-full rounded-xl border border-[#C7DDF6] bg-[#F6FAFF] py-2.5 pr-11 pl-9 text-xs text-[#13294B] placeholder:text-[#5C799B] focus:border-[#4F86E8] focus:ring-2 focus:ring-[#4F86E8]/25 focus:outline-none dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#EDF4FF] dark:placeholder:text-[#96B2D6]/80"
            />
            {(drugQuery || isPickerOpen) && (
              <button
                type="button"
                onClick={() => {
                  setDrugQuery('');
                  setIsPickerOpen(false);
                }}
                aria-label="Close drug picker"
                className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#4C688C] hover:bg-[#EAF3FE] hover:text-[#13294B] dark:text-[#96B2D6] dark:hover:bg-[#1E3557] dark:hover:text-[#EDF4FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            {/* Dropdown list */}
            {isPickerOpen && (
              <div className="mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-[#C7DDF6] bg-white shadow-lg dark:border-[#32548A] dark:bg-[#0E1B30]">
                {filteredFormulary.length === 0 ? (
                  <p className="px-3 py-4 text-center text-xs text-[#4C688C] dark:text-[#96B2D6]">
                    No formulary drug matches &ldquo;{drugQuery}&rdquo;.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#D2E4F8] dark:divide-[#26416B]">
                    {filteredFormulary.map((drug) => {
                      const alreadyAdded = selectedItems.some(
                        (item) => item.drugId === drug.id,
                      );
                      return (
                        <li key={drug.id}>
                          <button
                            type="button"
                            disabled={alreadyAdded}
                            onClick={() => addDrugToPad(drug.id)}
                            className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left transition-colors hover:bg-[#EAF3FE] disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-[#172A46]"
                          >
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                                {drug.genericName}
                              </div>
                              <div className="truncate text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                                {drug.class} · {drug.systems[0]}
                              </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg mc-pill-sky px-2 py-0.5 text-[10px] font-semibold">
                              {alreadyAdded ? (
                                'Added'
                              ) : (
                                <>
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                  Add
                                </>
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Selected Rx Items List */}
          <div className="mt-3.5 flex-1 space-y-2.5">
            {selectedItems.length === 0 ? (
              <div className="flex h-full min-h-36 flex-col items-center justify-center rounded-xl border border-dashed border-[#C7DDF6] bg-[#F5FAFF] px-4 py-6 text-center dark:border-[#32548A] dark:bg-[#0E1B30]/70">
                <Pill
                  className="h-6 w-6 text-[#4C688C]/60 dark:text-[#96B2D6]/60"
                  aria-hidden="true"
                />
                <p className="mt-2 text-xs font-semibold text-[#3C587A] dark:text-[#C2D6F2]">
                  Your Rx Pad is empty
                </p>
                <p className="mt-0.5 text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                  Search above to add drugs, then choose each administration
                  route.
                </p>
              </div>
            ) : (
              selectedItems.map((item) => {
                const drug = drugMap.get(item.drugId);
                return (
                  <div
                    key={item.drugId}
                    className="rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] p-3 dark:border-[#26416B] dark:bg-[#0E1B30]/85"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#13294B] dark:text-[#EDF4FF]">
                          {drug?.genericName ?? item.drugId}
                        </div>
                        <div className="text-[11px] text-[#4C688C] dark:text-[#96B2D6]">
                          {drug?.class}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.drugId)}
                        aria-label={`Remove ${drug?.genericName ?? item.drugId}`}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#4C688C] transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-[#96B2D6] dark:hover:text-rose-300"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    {/* Route Selector Pills */}
                    <div className="mt-2.5">
                      <span className="text-[10px] font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                        Route
                      </span>
                      <div
                        role="group"
                        aria-label={`Route for ${drug?.genericName ?? item.drugId}`}
                        className="mt-1.5 flex flex-wrap gap-1.5"
                      >
                        {ROUTES.map((route) => {
                          const isSelected = item.route === route;
                          return (
                            <button
                              key={route}
                              type="button"
                              onClick={() => updateItemRoute(item.drugId, route)}
                              aria-pressed={isSelected}
                              className={`min-h-9 min-w-[44px] cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? 'border-[#376ED4] mc-btn-primary'
                                  : 'border-[#C7DDF6] bg-white text-[#3C587A] hover:border-[#4F86E8]/60 hover:text-[#1D4ED8] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:text-[#EDF4FF]'
                              }`}
                            >
                              {route}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Dispense CTA */}
          <div className="mt-4 pt-2">
            <button
              type="button"
              disabled={selectedItems.length === 0}
              onClick={handleDispense}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl mc-btn-primary px-4 py-2.5 text-sm font-semibold shadow-xs transition-colors disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Dispense &amp; Check
            </button>
          </div>
        </aside>
      </div>

      {/* RESULT PANEL */}
      {result && (
        <div
          ref={resultRef}
          aria-live="polite"
          className="mc-card space-y-4 rounded-2xl p-4 sm:p-6"
        >
          {/* Color-coded Verdict Banner */}
          {(() => {
            const meta = VERDICT_META[result.verdict];
            const VerdictIcon = meta.icon;
            return (
              <div
                className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${meta.bannerClass}`}
              >
                <div className="flex items-start gap-3">
                  <VerdictIcon
                    className="mt-0.5 h-6 w-6 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold tracking-tight">
                        {meta.label}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${meta.badgeClass}`}
                      >
                        Score: {result.score}/100
                      </span>
                    </div>
                    <p className="mt-1 text-xs opacity-90">{meta.subtitle}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-current/25 bg-white/70 px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-white focus-visible:ring-2 focus-visible:ring-[#4F86E8] focus-visible:outline-none dark:bg-[#10203A]/60 dark:hover:bg-[#10203A]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Retry
                  </button>
                  {caseIndex < totalCases - 1 && (
                    <button
                      type="button"
                      onClick={() => switchCase(caseIndex + 1)}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-xl mc-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
                    >
                      Next Case
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Subtle note when target drugs are auto-added to Weak Drugs */}
          {(result.verdict === 'SUBOPTIMAL' ||
            result.verdict === 'DANGEROUS_ERROR') && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-rose-500/25 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-800 dark:border-rose-400/25 dark:bg-rose-500/10 dark:text-rose-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {autoAddedWeakIds.length > 0 ? (
                  <>
                    <strong>Added to Weak Drugs for review:</strong>{' '}
                    {autoAddedWeakIds
                      .map((id) => drugMap.get(id)?.genericName ?? id)
                      .join(', ')}
                    .
                  </>
                ) : (
                  <>
                    Target first-line drug(s) are already in{' '}
                    <strong>My Weak Drugs</strong> for review.
                  </>
                )}
              </span>
            </div>
          )}

          {/* Safety Alerts */}
          {result.safetyAlerts.length > 0 && (
            <div className="space-y-2">
              <h4 className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-rose-700 uppercase dark:text-rose-300">
                <AlertOctagon className="h-4 w-4" aria-hidden="true" />
                Safety Alerts ({result.safetyAlerts.length})
              </h4>
              <div className="space-y-2">
                {result.safetyAlerts.map((alert, index) => {
                  const isDanger = alert.severity === 'danger';
                  return (
                    <div
                      key={`${alert.drugId}-${alert.kind}-${index}`}
                      className={`rounded-xl border p-3.5 ${
                        isDanger
                          ? 'border-rose-500/35 bg-rose-50/85 dark:border-rose-400/35 dark:bg-rose-500/12'
                          : 'border-amber-500/35 bg-amber-50/85 dark:border-amber-400/30 dark:bg-amber-500/12'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                            isDanger
                              ? 'bg-rose-600 text-white'
                              : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {ALERT_KIND_LABELS[alert.kind]}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isDanger
                              ? 'text-rose-900 dark:text-rose-100'
                              : 'text-amber-900 dark:text-amber-100'
                          }`}
                        >
                          {alert.title}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isDanger
                            ? 'text-rose-900/90 dark:text-rose-100/90'
                            : 'text-amber-950/90 dark:text-amber-100/90'
                        }`}
                      >
                        {alert.message}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Recommended Regimen & Rubric Feedback */}
          <div className="rounded-xl border border-[#D7E3F4] bg-[#F5FAFF] p-4 dark:border-[#26416B] dark:bg-[#0E1B30]/80">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
                Rubric Feedback
              </h4>
              <span className="inline-flex items-center gap-1.5 rounded-full mc-pill-sage px-3 py-0.5 text-xs font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                First-line: {currentCase.recommendedRegimenLabel}
              </span>
            </div>

            <ul className="mt-3 space-y-2">
              {result.feedbackPoints.map((point, idx) => {
                let badge = 'text-[#1D4ED8] dark:text-[#82B8FF]';
                let prefix = 'Rationale: ';
                if (point.type === 'correct') {
                  badge = 'text-emerald-600 dark:text-emerald-400';
                  prefix = 'Correct: ';
                } else if (point.type === 'missed') {
                  badge = 'text-rose-600 dark:text-rose-400';
                  prefix = 'Missed: ';
                } else if (point.type === 'warning') {
                  badge = 'text-amber-600 dark:text-amber-400';
                  prefix = 'Caution: ';
                }

                return (
                  <li
                    key={`${point.type}-${idx}`}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#3C587A] sm:text-sm dark:text-[#C2D6F2]"
                  >
                    <span className={`font-semibold ${badge}`}>{prefix}</span>
                    <span>{point.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Exam Pearl */}
          <div className="rounded-xl mc-pill-sky p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              MBBS Exam Pearl
            </div>
            <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#13294B] sm:text-sm dark:text-[#EDF4FF]">
              {currentCase.examPearl}
            </p>
          </div>

          {/* Clickable Drug Chips -> Opens DrugDetailModal directly */}
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#4C688C] uppercase dark:text-[#96B2D6]">
              <BookOpen className="h-3.5 w-3.5 text-[#4F86E8] dark:text-[#82B8FF]" aria-hidden="true" />
              Tap any drug to inspect full monograph (PK/PD/ADR/DDI/CI)
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {result.reviewedDrugIds.map((drugId) => {
                const drug = drugMap.get(drugId);
                if (!drug) return null;

                const isTrap = result.safetyAlerts.some(
                  (a) => a.drugId === drugId && a.severity === 'danger',
                );
                const isMatched = result.matchedDrugIds.includes(drugId);

                let chipStyle =
                  'border-[#C7DDF6] bg-[#F5FAFF] text-[#3C587A] hover:border-[#4F86E8] hover:text-[#1D4ED8] dark:border-[#32548A] dark:bg-[#172A46] dark:text-[#C2D6F2] dark:hover:border-[#82B8FF] dark:hover:text-[#EDF4FF]';
                if (isTrap) {
                  chipStyle =
                    'border-rose-500/35 bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-200';
                } else if (isMatched) {
                  chipStyle =
                    'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-200';
                }

                return (
                  <button
                    key={drug.id}
                    type="button"
                    onClick={() => setModalDrug(drug)}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${chipStyle}`}
                  >
                    <Pill className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{drug.genericName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Subtle educational-use-only disclaimer */}
      <div
        role="note"
        className="mc-card flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-center text-[11px] font-medium text-[#4C688C] dark:text-[#96B2D6]"
      >
        <ShieldAlert
          className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
        <span>For MBBS revision only — not for clinical prescribing</span>
      </div>

      {/* DrugDetailModal opened directly from clickable chips */}
      <DrugDetailModal
        drug={modalDrug}
        isWeak={modalDrug ? weakDrugIds.has(modalDrug.id) : false}
        onToggleWeak={handleToggleWeak}
        onClose={() => setModalDrug(null)}
      />
    </section>
  );
}
