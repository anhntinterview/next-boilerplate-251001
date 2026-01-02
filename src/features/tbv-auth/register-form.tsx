"use client";

import * as React from "react";
import { registerAction } from "@/app/(auth)/register/action-v2";
import { RegisterState } from "./types";

const initialState: RegisterState | null = null;

export function RegisterForm() {
  const [state, submit, pending] = React.useActionState(
    registerAction,
    initialState,
  );

  return (
    <form action={submit} className="flex w-[500px] flex-col gap-2">
      <input
        className="border p-5"
        type="text"
        name="email"
        required
        placeholder="typing your email ..."
      />
      <input
        className="border p-5"
        type="password"
        name="password"
        placeholder="typing your password ..."
        required
      />
      <input
        className="border p-5"
        type="text"
        name="firstName"
        placeholder="typing your first name ..."
        required
      />
      <input
        className="border p-5"
        type="text"
        name="lastName"
        placeholder="typing your last name ..."
        required
      />
      <input
        className="border p-5"
        type="text"
        name="phone"
        placeholder="typing your phone ..."
        required
      />
      <input
        className="border"
        type="hidden"
        name="userType"
        value="CUSTOMER"
      />

      <button
        className="border hover:bg-black hover:text-[#fff]"
        disabled={pending}
      >
        {pending ? "Registering" : "Register"}
      </button>

      {state?.success === false && <p className="error">{state.error}</p>}
    </form>
  );
}
