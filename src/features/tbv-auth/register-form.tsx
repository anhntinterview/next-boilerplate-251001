"use client";

import * as React from "react";
import { registerAction, RegisterState } from "@/app/(auth)/register/action";

const initialState: RegisterState | null = null;

export function RegisterForm() {
  const [state, submit, pending] = React.useActionState(
    registerAction,
    initialState,
  );

  return (
    <form action={submit}>
      <input type="text" name="email" required />
      <input type="text" name="password" required />
      <input type="text" name="firstName" required />
      <input type="text" name="lastName" required />
      <input type="text" name="phone" required />
      <input type="hidden" name="userType" value="CUSTOMER" />

      <button disabled={pending}>{pending ? "Registering" : "Register"}</button>

      {state?.success === false && <p className="error">{state.error}</p>}
    </form>
  );
}
