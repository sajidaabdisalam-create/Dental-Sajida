import {Component, type ErrorInfo, type ReactNode} from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected application error',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7FBFD] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#DCECF2] rounded-2xl p-8 text-center shadow-sm">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-[#EEF7FA] text-[#0D9488] flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5" strokeLinecap="round" />
                <circle cx="12" cy="16" r="0.8" fill="currentColor" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#0F2430] mb-2">
              Маалыматты жүктөөдө ката кетти
            </h2>
            <p className="text-sm text-[#4A6572] mb-6 leading-relaxed">
              Баракчаны жаңыртып көрүңүз же кийинчерээк кайра кириңиз.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#0D9488] text-white text-sm font-medium hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              Баракчаны жаңыртуу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
