import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { ANATOMY_MAP } from '../../data/anatomyCatalog';
import { formatSideLabel } from '../../data/brainManifest';
import { BODY_SYSTEM_MAP, BODY_SYSTEMS } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import {
  askAnatomyTutor,
  clearTutorCache,
  getStoredGeminiKey,
  hasGeminiApiKey,
  parseTextIntoSegments,
  setStoredGeminiKey,
} from '../../services/tutorService';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  body: string;
  hiddenAnswer?: string;
  source?: 'gemini' | 'cache' | 'offline';
  fallbackNotice?: string;
  structureLabel?: string;
}

const QUICK_PROMPTS = [
  'Blood supply & classic lesion',
  'Quiz me (1 SBAQ, hide answer)',
  'Explain relations & show in 3D',
  'High-yield exam pearl',
] as const;

/**
 * Renders plain text with lightweight **bold** formatting (strips raw markdown asterisks cleanly).
 */
function renderInlineBold(value: string) {
  const parts = value.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

/**
 * Renders tutor text with inline clickable 3D-synced structure chips,
 * clean bullet points, and **bold** spans.
 */
function RichTutorText({
  text,
  onFocusStructure,
}: {
  text: string;
  onFocusStructure: (id: string) => void;
}) {
  const lines = text.split('\n');

  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, lineIdx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) {
          return <div key={lineIdx} className="h-1" />;
        }

        const isBullet = /^[-*•]\s+/.test(trimmed);
        const cleanLine = isBullet ? trimmed.replace(/^[-*•]\s+/, '') : trimmed;
        const segments = parseTextIntoSegments(cleanLine);

        const content = segments.map((seg, segIdx) => {
          if (seg.type === 'text') {
            return <span key={segIdx}>{renderInlineBold(seg.value)}</span>;
          }
          const target = ANATOMY_MAP[seg.structureId];
          const sys = target ? BODY_SYSTEM_MAP[target.system] : null;
          return (
            <button
              key={segIdx}
              type="button"
              onClick={() => onFocusStructure(seg.structureId)}
              title={`Fly 3D camera to ${target?.name ?? seg.label}${
                target?.isDeepStructure ? ' (auto-enables X-Ray)' : ''
              }`}
              className="mx-0.5 inline-flex items-center gap-1 rounded-full border border-[#4F86E8]/35 bg-[#4F86E8]/12 px-2 py-0.5 align-baseline text-[11px] font-semibold text-[#2E62C4] transition hover:border-[#4F86E8] hover:bg-[#4F86E8] hover:text-white dark:border-blue-300/30 dark:bg-[#4F86E8]/22 dark:text-blue-200 dark:hover:bg-[#4F86E8] dark:hover:text-white"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: sys?.color ?? '#4F86E8' }}
              />
              <span>{seg.label}</span>
              <ArrowUpRight className="h-2.5 w-2.5 shrink-0 opacity-75" />
            </button>
          );
        });

        if (isBullet) {
          return (
            <div key={lineIdx} className="flex items-start gap-1.5 text-xs leading-relaxed">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F86E8]" />
              <div className="min-w-0 flex-1">{content}</div>
            </div>
          );
        }

        return (
          <p key={lineIdx} className="text-xs leading-relaxed">
            {content}
          </p>
        );
      })}
    </div>
  );
}

export function AnatomyTutor() {
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const selectedBrainNodeId = useAnatoLabStore((s) => s.selectedBrainNodeId);
  const selectedSystemMesh = useAnatoLabStore((s) => s.selectedSystemMesh);
  const brainManifest = useAnatoLabStore((s) => s.brainManifest);
  const activeSystems = useAnatoLabStore((s) => s.activeSystems);
  const focusStructureFromTutor = useAnatoLabStore((s) => s.focusStructureFromTutor);

  const focusedStructure = selectedId ? ANATOMY_MAP[selectedId] : null;
  const focusedBrainNode =
    selectedBrainNodeId !== null
      ? brainManifest.find((n) => n.id === selectedBrainNodeId) ?? null
      : null;
  const activeDisplayName = focusedBrainNode
    ? `${focusedBrainNode.label} (${formatSideLabel(focusedBrainNode.side)})`
    : selectedSystemMesh
      ? selectedSystemMesh.label
      : focusedStructure?.name ?? null;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // API Settings Modal state
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState(() => getStoredGeminiKey());
  const [showKey, setShowKey] = useState(false);
  const [liveReady, setLiveReady] = useState(() => hasGeminiApiKey());
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (rawPrompt: string) => {
    const prompt = rawPrompt.trim();
    if (!prompt || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      body: prompt,
      structureLabel: activeDisplayName ?? undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const activeSystemIds = BODY_SYSTEMS.filter((s) => activeSystems[s.id]?.visible).map(
      (s) => s.id
    );

    const history = messages.slice(-6).map((m) => ({
      role: m.role,
      text:
        m.role === 'assistant' && m.hiddenAnswer && revealedIds[m.id]
          ? `${m.body}\n\n${m.hiddenAnswer}`
          : m.body,
    }));

    const response = await askAnatomyTutor({
      prompt,
      focusedStructure,
      focusedBrainNode,
      focusedSystemMeshLabel: selectedSystemMesh?.label ?? null,
      focusedSystemMeshSystem: selectedSystemMesh
        ? BODY_SYSTEM_MAP[selectedSystemMesh.systemId].name
        : null,
      activeSystemIds,
      history,
    });

    const aiMsg: ChatMessage = {
      id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'assistant',
      body: response.body,
      hiddenAnswer: response.hiddenAnswer,
      source: response.source,
      fallbackNotice: response.fallbackNotice,
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleSend(input);
  };

  const handleSaveApiKey = (e: FormEvent) => {
    e.preventDefault();
    setStoredGeminiKey(apiKeyDraft);
    setLiveReady(hasGeminiApiKey());
    setSavedNotice(apiKeyDraft.trim() ? 'API key saved locally' : 'API key cleared');
    window.setTimeout(() => setSavedNotice(null), 2000);
  };

  const handleClearCache = () => {
    clearTutorCache();
    setSavedNotice('Tutor cache cleared');
    window.setTimeout(() => setSavedNotice(null), 2000);
  };

  const toggleReveal = (msgId: string) => {
    setRevealedIds((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Mode / API Key Status Strip */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 bg-slate-50/70 px-3.5 py-2 dark:border-blue-300/12 dark:bg-[#0B172B]/65">
        {liveReady ? (
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Gemini 2.5 Flash-Lite Live</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-800 transition hover:bg-amber-500/18 dark:text-amber-200"
          >
            <WifiOff className="h-3 w-3 shrink-0" />
            <span>Offline Mode — Add Gemini API Key for live Q&amp;A</span>
          </button>
        )}

        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setRevealedIds({});
              }}
              className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-white/8 dark:hover:text-slate-200"
              title="Clear conversation"
              aria-label="Clear conversation"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setApiKeyDraft(getStoredGeminiKey());
              setSettingsOpen(true);
            }}
            className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-200/70 hover:text-[#4F86E8] dark:hover:bg-white/8 dark:hover:text-blue-300"
            title="Gemini API Settings"
            aria-label="Gemini API Settings"
          >
            <KeyRound className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Chat Thread */}
      <div
        ref={scrollRef}
        className="anatolab-scroll flex-1 space-y-3 overflow-y-auto px-3.5 py-3"
      >
        {messages.length === 0 ? (
          <div className="space-y-3 py-1">
            <div className="rounded-2xl border border-[#4F86E8]/22 bg-gradient-to-br from-[#4F86E8]/[0.1] to-transparent p-3.5 dark:from-[#4F86E8]/[0.18]">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4F86E8] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div>
                  <div className="font-display text-xs font-bold text-slate-900 dark:text-white">
                    Full-Body 3D Anatomy Tutor
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-300">
                    3D-synced clinical Q&amp;A across all 7 body systems
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activeDisplayName ? (
                  <>
                    Ready to discuss{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {activeDisplayName}
                    </span>
                    . Tap a quick prompt below or ask about any bone, muscle, vessel, organ, or
                    nerve—clicking any structure chip flies the 3D camera directly to it.
                  </>
                ) : (
                  <>
                    Select any 3D structure across Skeletal, Muscular, CVS, Respiratory, GIT,
                    Urinary, or Nervous systems, or tap a chip below to launch MBBS revision:
                  </>
                )}
              </p>

              {!activeDisplayName && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(
                    [
                      'thoracic-cage',
                      'pectoralis-major',
                      'heart',
                      'right-lung-superior',
                      'liver',
                      'right-kidney',
                      'frontal-lobe',
                    ] as const
                  ).map(
                    (id) => {
                      const item = ANATOMY_MAP[id];
                      if (!item) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => focusStructureFromTutor(id)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#4F86E8] hover:text-[#4F86E8] dark:border-blue-300/20 dark:bg-[#0E1E38] dark:text-slate-200"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: BODY_SYSTEM_MAP[item.system].color }}
                          />
                          <span>{item.name.replace(/\s*\(.*?\)\s*/g, '')}</span>
                          <ArrowUpRight className="h-2.5 w-2.5 opacity-70" />
                        </button>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[88%] rounded-2xl rounded-br-md bg-[#4F86E8] px-3 py-2 text-xs font-medium text-white shadow-xs">
                    {msg.structureLabel && (
                      <div className="mb-0.5 text-[10px] font-semibold text-blue-100/90">
                        Re: {msg.structureLabel}
                      </div>
                    )}
                    <p className="leading-relaxed">{msg.body}</p>
                  </div>
                </div>
              );
            }

            const isRevealed = Boolean(revealedIds[msg.id]);

            return (
              <div key={msg.id} className="flex justify-start">
                <div className="max-w-[96%] space-y-2.5 rounded-2xl rounded-bl-md border border-slate-200/80 bg-white/85 px-3.5 py-2.5 text-slate-700 shadow-xs dark:border-blue-300/15 dark:bg-[#0D1D37]/90 dark:text-slate-200">
                  {msg.fallbackNotice && (
                    <div className="rounded-lg bg-amber-500/10 px-2 py-1 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                      {msg.fallbackNotice}
                    </div>
                  )}

                  <RichTutorText
                    text={msg.body}
                    onFocusStructure={focusStructureFromTutor}
                  />

                  {/* Collapsible SBAQ Reveal Answer Section */}
                  {msg.hiddenAnswer && (
                    <div className="border-t border-slate-200/70 pt-2 dark:border-blue-300/12">
                      <button
                        type="button"
                        onClick={() => toggleReveal(msg.id)}
                        className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
                          isRevealed
                            ? 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 dark:bg-white/10 dark:text-slate-200'
                            : 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                        }`}
                      >
                        {isRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hide Answer</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Reveal Answer</span>
                          </>
                        )}
                      </button>

                      {isRevealed && (
                        <div className="mt-2 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-2.5 text-slate-800 dark:bg-emerald-500/[0.12] dark:text-emerald-50">
                          <RichTutorText
                            text={msg.hiddenAnswer}
                            onFocusStructure={focusStructureFromTutor}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Source badge */}
                  <div className="flex items-center justify-between pt-0.5 text-[10px] text-slate-400 dark:text-slate-500">
                    <span>
                      {msg.source === 'gemini'
                        ? 'Gemini 2.5 Flash-Lite'
                        : msg.source === 'cache'
                          ? 'Cached response'
                          : 'Offline MBBS Tutor'}
                    </span>
                    <span>Educational revision only</span>
                  </div>
                </div>
              </div>
            );
          })
        )}

        {isLoading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200/80 bg-white/80 px-3 py-2 text-xs text-slate-500 dark:border-blue-300/15 dark:bg-[#0D1D37]/85 dark:text-slate-300">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#4F86E8]" />
              <span>Consulting anatomy tutor...</span>
            </div>
          </div>
        )}
      </div>

      {/* 4 One-Tap MBBS Quick Prompts + Chat Input */}
      <div className="space-y-2 border-t border-slate-200/70 bg-white/60 p-3 dark:border-blue-300/12 dark:bg-[#0A1629]/75">
        <div className="grid grid-cols-2 gap-1.5">
          {QUICK_PROMPTS.map((qp) => (
            <button
              key={qp}
              type="button"
              disabled={isLoading}
              onClick={() => void handleSend(qp)}
              className="rounded-xl border border-slate-200/90 bg-white/85 px-2.5 py-1.5 text-left text-[11px] font-semibold leading-snug text-slate-700 transition hover:border-[#4F86E8]/50 hover:bg-[#4F86E8]/8 hover:text-[#3B73D9] disabled:opacity-50 dark:border-blue-300/15 dark:bg-[#10213D]/85 dark:text-slate-200 dark:hover:border-[#4F86E8]/60 dark:hover:text-blue-200"
            >
              {qp}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-1.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              activeDisplayName
                ? `Ask about ${activeDisplayName}...`
                : 'Ask about any bone, muscle, organ, vessel...'
            }
            aria-label="Ask AI Anatomy Tutor"
            className="flex-1 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4F86E8] focus:outline-none dark:border-blue-300/18 dark:bg-[#0D1C35] dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4F86E8] text-white shadow-xs transition hover:bg-[#3B73D9] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Compact Gemini API Settings Modal */}
      {settingsOpen && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs">
          <div className="anatolab-glass w-full max-w-xs rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-[#4F86E8]" />
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Gemini API Settings
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/8"
                aria-label="Close API settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
              Enter your Gemini API key to enable live{' '}
              <span className="font-mono text-[10px]">gemini-2.5-flash-lite</span> tutoring. Stored
              locally in your browser only (<span className="font-mono text-[10px]">anatolab_gemini_key</span>).
            </p>

            <form onSubmit={handleSaveApiKey} className="mt-3 space-y-2.5">
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKeyDraft}
                  onChange={(e) => setApiKeyDraft(e.target.value)}
                  placeholder="AIza..."
                  autoComplete="off"
                  className="w-full rounded-xl border border-slate-200/90 bg-white py-2 pr-9 pl-3 font-mono text-xs text-slate-800 focus:border-[#4F86E8] focus:outline-none dark:border-blue-300/20 dark:bg-[#0B172B] dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={showKey ? 'Hide API key' : 'Show API key'}
                >
                  {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#4F86E8] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#3B73D9]"
                >
                  <Check className="h-3.5 w-3.5" />
                  Save Key
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setApiKeyDraft('');
                    setStoredGeminiKey('');
                    setLiveReady(hasGeminiApiKey());
                    setSavedNotice('Key removed (Offline Mode)');
                    window.setTimeout(() => setSavedNotice(null), 2000);
                  }}
                  className="rounded-xl border border-slate-200/90 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-400/50 hover:text-red-600 dark:border-blue-300/18 dark:text-slate-300"
                >
                  Clear
                </button>
              </div>
            </form>

            <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 dark:border-blue-300/12">
              <button
                type="button"
                onClick={handleClearCache}
                className="text-[11px] font-semibold text-slate-500 transition hover:text-[#4F86E8] dark:text-slate-400"
              >
                Clear cached answers
              </button>
              {savedNotice && (
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                  {savedNotice}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
