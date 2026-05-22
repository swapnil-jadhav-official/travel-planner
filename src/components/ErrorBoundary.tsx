'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { MESSAGES } from '@/lib/messages';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-4 rounded-xl border border-red-200 bg-red-50 p-8 text-center"
        >
          <AlertTriangle className="h-10 w-10 text-red-600" aria-hidden="true" />
          <p className="text-lg font-semibold text-red-700">
            {MESSAGES.errors.boundaryTitle}
          </p>
          <p className="text-sm text-red-500">
            {this.state.error?.message ?? MESSAGES.errors.boundaryFallback}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: undefined })}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            {MESSAGES.errors.tryAgain}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
