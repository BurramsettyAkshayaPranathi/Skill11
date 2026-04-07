import React from 'react';
import Dashboard from './components/Dashboard';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unknown React render error',
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App render failed:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100vh',
            padding: '32px',
            background: '#fff7f7',
            color: '#7a1f1f',
            fontFamily: 'Segoe UI, sans-serif',
          }}
        >
          <h1>Application Error</h1>
          <p>The React app hit a runtime error while rendering.</p>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              padding: '16px',
              borderRadius: '12px',
              background: '#ffe3e3',
            }}
          >
            {this.state.errorMessage}
          </pre>
        </main>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <AppErrorBoundary>
      <Dashboard />
    </AppErrorBoundary>
  );
}

export default App;
