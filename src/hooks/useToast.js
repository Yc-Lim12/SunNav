import React from "react";

// A message that clears itself. Showing another restarts the timer, and
// unmounting cancels it.
export function useToast(duration) {
  const [toast, setToast] = React.useState("");
  const timer = React.useRef(null);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const showToast = React.useCallback((message) => {
    clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(""), duration);
  }, [duration]);
  return [toast, showToast];
}
