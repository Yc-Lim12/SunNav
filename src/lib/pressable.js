// Props that make a non-button element behave like a button for keyboard and
// screen-reader users. Usage: <div {...pressable(onClick)}>
export function pressable(onClick) {
  if (!onClick) return {};
  return {
    role: "button",
    tabIndex: 0,
    onClick,
    onKeyDown: (e) => {
      if (e.target !== e.currentTarget) return; // a nested control handles its own keys
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      onClick(e);
    },
  };
}
