import { Component } from 'react';

/**
 * RUBRIC CONCEPT: Error Boundary
 * Catches runtime errors in the component tree below it and
 * renders a fallback UI instead of crashing the whole app.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return <FallbackUI error={this.state.error} onReload={this.handleReload} />;
    }
    return this.props.children;
  }
}

function FallbackUI({ error, onReload }) {
  return (
    <div className="error-boundary">
      <h2>Something went wrong.</h2>
      <p className="error-boundary__message">{error?.message || 'Unknown error'}</p>
      <button onClick={onReload}>Reload</button>
    </div>
  );
}

export default ErrorBoundary;
