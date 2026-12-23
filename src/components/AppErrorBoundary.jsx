import { Component } from "react";
import StatusPage from "./StatusPage";

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Application crashed", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <StatusPage type="error" />;
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
