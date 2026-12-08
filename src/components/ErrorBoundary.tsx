import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** Compact fallback for a single section instead of the whole page */
  inline?: boolean;
}

interface State {
  failed: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[The Cage] render error", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    if (this.props.inline) {
      return (
        <div className="mx-auto max-w-xl px-6 py-16 text-center">
          <p className="font-display text-2xl text-ink-900">This section could not be displayed.</p>
          <p className="mt-2 text-sm text-ink-500">تعذّر عرض هذا القسم.</p>
          <button
            type="button"
            onClick={() => this.setState({ failed: false })}
            className="mt-6 border border-gold-500 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink-900 transition-colors hover:bg-gold-400"
          >
            Try again · إعادة المحاولة
          </button>
        </div>
      );
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream-100 px-6 text-center">
        <p className="font-display text-4xl text-ink-900">Something went wrong</p>
        <p className="mt-2 text-base text-ink-500">حدث خطأ غير متوقع</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 bg-ink-900 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-cream-50 transition-colors hover:bg-ink-700"
        >
          Reload page · إعادة التحميل
        </button>
      </div>
    );
  }
}
