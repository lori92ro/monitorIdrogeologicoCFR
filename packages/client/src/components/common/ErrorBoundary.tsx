import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="p-8 text-center">
            <h2 className="text-lg font-semibold text-red-600 mb-2">Errore</h2>
            <p className="text-gray-600">{this.state.error?.message || 'Si è verificato un errore.'}</p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
