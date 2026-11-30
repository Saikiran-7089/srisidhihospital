import { Component, type ErrorInfo, type ReactNode } from 'react';

interface FirebaseErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

interface FirebaseErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends Component<
  FirebaseErrorBoundaryProps,
  FirebaseErrorBoundaryState
> {
  constructor(props: FirebaseErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): FirebaseErrorBoundaryState {
    let message = 'Unable to connect to hospital records right now. Please try again.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed.error?.includes('Quota exceeded')) {
        message =
          'Daily database quota has been reached. Quota resets tomorrow; please contact the hospital administrator.';
      } else if (parsed.error?.includes('permission')) {
        message =
          'Your signed-in account does not have permission to access hospital appointment records.';
      }
    } catch {
      // Standard non-JSON error
    }
    return { hasError: true, message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Staff Portal ErrorBoundary caught:', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-4">
          <div
            role="alert"
            className="max-w-md w-full p-6 rounded-3xl bg-surface-container-lowest border border-surface-container shadow-md flex flex-col items-center text-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                shield_locked
              </span>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-secondary">
                Staff Portal Unavailable
              </h2>
              <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <button
              type="button"
              onClick={this.handleRetry}
              className="h-11 px-6 rounded-full bg-primary text-on-primary text-sm font-bold hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
