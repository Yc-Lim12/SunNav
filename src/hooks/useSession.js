import React from "react";
import { createSession, sessionReducer, toUser } from "../app/session.js";

export function useSession(guest) {
  const [state, rawDispatch] = React.useReducer(sessionReducer, undefined, createSession);
  const dispatch = React.useCallback((action) => rawDispatch({ ...action, guest }), [guest]);
  return { user: toUser(state, guest), session: guest ? state.guest : state.student, dispatch };
}
