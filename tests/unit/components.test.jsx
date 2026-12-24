import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { ErrorBoundary } from "../../src/components/ErrorBoundary.jsx";
import { Btn, Switch } from "../../src/components/ui.jsx";
import { RegisterScreen } from "../../src/features/auth/RegisterScreen.jsx";
import { useToast } from "../../src/hooks/useToast.js";
import { createTranslator } from "../../src/i18n/index.js";
import { pressable } from "../../src/lib/pressable.js";
import { resolveTheme } from "../../src/theme/theme.js";

const theme = resolveTheme("classic", false, false);
const t = createTranslator("en");

describe("pressable", () => {
  it("activates on Enter and Space but not other keys", () => {
    const onClick = vi.fn();
    render(<div {...pressable(onClick)}>Row</div>);
    const row = screen.getByRole("button");
    fireEvent.keyDown(row, { key: "Enter" });
    fireEvent.keyDown(row, { key: " " });
    fireEvent.keyDown(row, { key: "a" });
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("adds nothing when there is no handler", () => {
    expect(pressable(undefined)).toEqual({});
  });
});

it("Switch toggles once and does not also trigger the row around it", () => {
  const onRow = vi.fn();
  const onChange = vi.fn();
  render(<div {...pressable(onRow)}><Switch theme={theme} checked={false} onChange={onChange}/></div>);
  fireEvent.click(screen.getByRole("switch"));
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onRow).not.toHaveBeenCalled();
});

it("Btn with href renders a link", () => {
  render(<Btn theme={theme} href="tel:999">Call</Btn>);
  expect(screen.getByRole("link").getAttribute("href")).toBe("tel:999");
});

it("ErrorBoundary contains a crash and offers a way home", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  // jsdom reports the error React rethrows; it is expected here.
  const quiet = (e) => e.preventDefault();
  window.addEventListener("error", quiet);
  const onHome = vi.fn();
  const Broken = () => { throw new Error("boom"); };
  render(<ErrorBoundary theme={theme} t={t} onHome={onHome}><Broken/></ErrorBoundary>);
  fireEvent.click(screen.getByText("Back to Home"));
  expect(onHome).toHaveBeenCalled();
  window.removeEventListener("error", quiet);
});

it("useToast restarts its timer for each message", () => {
  vi.useFakeTimers();
  const { result } = renderHook(() => useToast(1000));
  act(() => result.current[1]("one"));
  act(() => vi.advanceTimersByTime(900));
  act(() => result.current[1]("two"));
  act(() => vi.advanceTimersByTime(900));
  expect(result.current[0]).toBe("two");
  act(() => vi.advanceTimersByTime(100));
  expect(result.current[0]).toBe("");
  vi.useRealTimers();
});

it("registration blocks mismatched passwords and submits what was entered", () => {
  const onDone = vi.fn();
  render(<RegisterScreen theme={theme} t={t} onDone={onDone} goLogin={() => {}}/>);
  const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  const submit = screen.getByRole("button", { name: "Register" });
  type("Full name", "Aisyah");
  type("Password", "secret-1");
  type("Confirm password", "secret-2");
  fireEvent.click(screen.getByRole("checkbox"));
  expect(screen.getByRole("alert").textContent).toBe("Passwords don't match");
  expect(submit.disabled).toBe(true);
  type("Confirm password", "secret-1");
  fireEvent.click(submit);
  expect(onDone).toHaveBeenCalledWith({ name: "Aisyah", sid: "", program: "Diploma in IT" });
});
