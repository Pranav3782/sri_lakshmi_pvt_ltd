import React from 'react';
import { AlertTriangle, RefreshCw, Phone } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary] Caught rendering error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F5EF] flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-xs border border-[#E8E4DC] shadow-xl text-center">
            <div className="w-14 h-14 rounded-full bg-[#FFF0E5] text-[#F36B21] flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-extrabold text-[#171717] mb-2">
              Something Went Wrong
            </h1>
            <p className="text-sm text-[#555555] mb-6 leading-relaxed">
              We encountered an unexpected display issue. Please reload the page or contact our team directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="bg-[#F36B21] hover:bg-[#D95610] text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="tel:7776909413"
                className="bg-[#171717] hover:bg-black text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xs flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 77769 09413</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
