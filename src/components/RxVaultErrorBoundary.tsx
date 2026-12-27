import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

interface RxVaultErrorBoundaryProps {
  children: ReactNode;
  onRetry?: () => void;
  onGoHome?: () => void;
}

interface RxVaultErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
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

/**
 * Isolates RxVault lazy-chunk or runtime errors so a failure inside /rxvault
 * can never unmount the MedChamp V2 shell or blank-screen <div id="root">.
 */
export default class RxVaultErrorBoundary extends Component<
  RxVaultErrorBoundaryProps,
  RxVaultErrorBoundaryState
> {
  state: RxVaultErrorBoundaryState = {
    hasError: false,
    isChunkError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): RxVaultErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadError(error),
      errorMessage: error.message || 'Unexpected error while loading RxVault.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[RxVaultErrorBoundary]', error, info.componentStack);
  }

  handleReloadRxVault = (): void => {
    if (this.state.isChunkError && typeof window !== 'undefined') {
      // Stale bundle after a fresh deployment: hard reload picks up the new asset manifest.
      window.location.reload();
      return;
    }
    this.setState({ hasError: false, isChunkError: false, errorMessage: '' });
    this.props.onRetry?.();
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="mc-card rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[280px]"
      >
        <div className="w-12 h-12 rounded-2xl mc-pill-blush flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-1.5 max-w-md">
          <h2 className="text-lg font-bold text-[#13294B] dark:text-[#EDF4FF]">
            {this.state.isChunkError
              ? 'MedChamp was updated — reload to open RxVault'
              : 'RxVault hit an unexpected snag'}
          </h2>
          <p className="text-xs sm:text-sm text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
            {this.state.isChunkError
              ? 'A newer version of RxVault is available. Reload to fetch the latest module cleanly—your study decks and progress are safe.'
              : 'Your MedChamp decks and RxVault progress are safe. Try reloading RxVault or return to Home.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={this.handleReloadRxVault}
            className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reload RxVault
          </button>

          {this.props.onGoHome && (
            <button
              type="button"
              onClick={() => {
                this.setState({
                  hasError: false,
                  isChunkError: false,
                  errorMessage: '',
                });
                this.props.onGoHome?.();
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-[#C7DDF6] bg-[#F5FAFF] hover:bg-[#EAF3FE] dark:border-[#32548A] dark:bg-[#172A46] dark:hover:bg-[#1E3557] text-[#13294B] dark:text-[#EDF4FF] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              Back to Home
            </button>
          )}
        </div>
      </div>
    );
  }
}
