import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unable to initialize 3D WebGL context.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('AnatoLab 3D Scene Error:', error, info);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, message: '' });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="anatolab-glass max-w-md rounded-2xl p-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              3D WebGL Renderer Unavailable
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {this.state.message}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Check that hardware acceleration and WebGL are enabled in your browser.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4F86E8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B73D9]"
            >
              <RotateCcw className="h-4 w-4" />
              Retry 3D View
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
