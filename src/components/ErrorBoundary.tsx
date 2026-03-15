import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <section className="error-page">
          <div className="container">
            <div className="error-content">
              <h1>Oops! Something went wrong</h1>
              <p>We apologize for the inconvenience. Please try refreshing the page.</p>
              <div className="error-actions">
                <button
                  className="primary-button"
                  onClick={() => window.location.reload()}
                >
                  Refresh Page
                </button>
                <button
                  className="secondary-button"
                  onClick={() => window.location.href = '/'}
                >
                  Go Home
                </button>
              </div>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="error-details">
                  <summary>Error Details (Development)</summary>
                  <pre>{this.state.error.toString()}</pre>
                </details>
              )}
            </div>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary