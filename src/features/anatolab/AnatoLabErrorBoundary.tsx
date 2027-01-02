import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCcw, Zap } from 'lucide-react';

interface AnatoLabErrorBoundaryProps {
  children: ReactNode;
  webglContextLost?: boolean;
  onRetry?: () => void;
  onRetryLiteMode?: () => void;
  onGoHome?: () => void;
}

interface AnatoLabErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
  isWebGLError: boolean;
  errorMessage: string;
}

function isChunkLoadError(error: Error): boolean {
  const msg = `${error.name} ${error.message}`.toLowerCase();
  return (
    msg.includes('dynamically imported module') ||
    msg.includes('loading chunk') ||
    msg.includes('importing a module script failed') ||
    msg.includes('failed to fetch') ||
    msg.includes('chunkloaderror')
  );
}

function isWebGLFailure(error: Error): boolean {
  const msg = `${error.name} ${error.message}`.toLowerCase();
  return (
    msg.includes('webgl') ||
    msg.includes('context lost') ||
    msg.includes('renderer') ||
    msg.includes('shader')
  );
}

function isLiteModeAlreadyActive(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('anatolab_lite_mode') === 'true';
  } catch {
    return false;
  }
}

/**
 * Isolates AnatoLab 3D lazy-chunk, runtime, and WebGL context-loss errors so a
 * failure inside /anatolab can never unmount the MedChamp V2 shell.
 * Zero Three.js / R3F imports so importing this boundary adds 0 KB to main bundle.
 */
export default class AnatoLabErrorBoundary extends Component<
  AnatoLabErrorBoundaryProps,
  AnatoLabErrorBoundaryState
> {
  state: AnatoLabErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
    isWebGLError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): AnatoLabErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
      isWebGLError: isWebGLFailure(error),
      errorMessage: error.message || 'Unexpected error while loading AnatoLab 3D.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[AnatoLabErrorBoundary]', error, info.componentStack);
  }

  handleReloadAnatoLab = (): void => {
    if (this.state.isChunkError && typeof window !== 'undefined') {
      window.location.reload();
      return;
    }
    this.setState({
      hasError: false,
      isChunkError: false,
      isWebGLError: false,
      errorMessage: '',
    });
    this.props.onRetry?.();
  };

  handleRetryLiteMode = (): void => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('anatolab_lite_mode', 'true');
      } catch {
        // Ignore restricted storage errors
      }
    }
    this.setState({
      hasError: false,
      isChunkError: false,
      isWebGLError: false,
      errorMessage: '',
    });
    if (this.props.onRetryLiteMode) {
      this.props.onRetryLiteMode();
    } else {
      this.props.onRetry?.();
    }
  };

  render(): ReactNode {
    const showFallback = this.state.hasError || Boolean(this.props.webglContextLost);
    if (!showFallback) {
      return this.props.children;
    }

    const isWebGL = this.state.isWebGLError || Boolean(this.props.webglContextLost);
    const liteAlreadyOn = isLiteModeAlreadyActive();

    return (
      <div className="p-4 sm:p-8 flex items-center justify-center min-h-[340px]">
        <div
          role="alert"
          className="mc-card rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 max-w-lg w-full"
        >
          <div className="w-12 h-12 rounded-2xl mc-pill-blush flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>

          <div className="space-y-1.5 max-w-md">
            <h2 className="text-lg font-bold text-mc-ink dark:text-mc-ink">
              {this.state.isChunkError
                ? 'MedChamp was updated — reload to open AnatoLab 3D'
                : isWebGL
                  ? '3D graphics context paused'
                  : 'AnatoLab 3D hit an unexpected snag'}
            </h2>
            <p className="text-xs sm:text-sm text-mc-sub dark:text-mc-sub leading-relaxed">
              {this.state.isChunkError
                ? 'A newer version of AnatoLab 3D is available. Reload to fetch the latest module cleanly—your study decks and progress are safe.'
                : isWebGL
                  ? 'Your device temporarily reclaimed GPU memory for the 3D WebGL view. Reload to resume, or switch to Lite Mode for smoother tablet performance.'
                  : 'Your MedChamp decks and saved pins are safe. Try reloading AnatoLab 3D, switching to Lite Mode, or returning to Home.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={this.handleReloadAnatoLab}
              className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reload AnatoLab 3D
            </button>

            {!liteAlreadyOn && (
              <button
                type="button"
                onClick={this.handleRetryLiteMode}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-amber-400/60 bg-amber-500/12 hover:bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                Switch to Lite Mode &amp; Retry
              </button>
            )}

            {this.props.onGoHome && (
              <button
                type="button"
                onClick={() => {
                  this.setState({
                    hasError: false,
                    isChunkError: false,
                    isWebGLError: false,
                    errorMessage: '',
                  });
                  this.props.onGoHome?.();
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-mc-line-strong bg-mc-panel hover:bg-mc-well dark:border-mc-line-strong dark:bg-mc-panel dark:hover:bg-mc-raised text-mc-ink dark:text-mc-ink text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                Back to Home
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
}
