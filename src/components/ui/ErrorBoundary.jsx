import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary]', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-white p-8">
          <div className="bg-red-900/30 border border-red-500/50 rounded-xl p-8 max-w-md text-center">
            <h2 className="text-xl font-bold mb-3">Something went wrong</h2>
            <p className="text-gray-400 mb-6">The 3D scene encountered an error. This does not affect the rest of the application.</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
            >
              Reload Scene
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
