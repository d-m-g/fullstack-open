import React from "react"
import { Alert, Button } from "@mui/material"

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error", error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert severity="error" sx={{ my: 2 }}>
          <h2>Something went wrong.</h2>
          <p>{this.state.error.message}</p>
          <Button
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            try again
          </Button>
        </Alert>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
