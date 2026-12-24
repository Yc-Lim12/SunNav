import React from "react";

// Contains a crash to the screen that caused it. Give it a `key` that changes
// on navigation so moving elsewhere recovers.
export class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error("Screen crashed", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const { theme, t, onHome } = this.props;
    return (
      <div role="alert" style={{ position: "absolute", inset: 0, background: theme.bg, color: theme.text, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 800 }}>{t("errorTitle")}</div>
        <button onClick={() => { this.setState({ failed: false }); onHome(); }} style={{ padding: "12px 18px", borderRadius: 14, border: "none", background: theme.primary, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>{t("errorBack")}</button>
      </div>
    );
  }
}
