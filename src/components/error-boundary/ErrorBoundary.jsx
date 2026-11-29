import { Component } from "react";
import ServerError from "../../pages/error/ServerError";

// Catches an error while a page is drawn and shows the 500 page instead of a
// blank screen. Give it a "key" that changes per page, so it resets on navigation.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Page failed to render:", error);
  }

  render() {
    if (this.state.failed) return <ServerError />;
    return this.props.children;
  }
}
