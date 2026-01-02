"use client";

import { useFormState } from "react-dom";
import { verifyEmailAction } from "./action";

export default function VerifyEmailPage() {
  const [state, action] = useFormState(verifyEmailAction, null);

  return (
    <form action={action} className="max-w-sm space-y-4">
      <h1 className="text-xl font-semibold">Verify your email</h1>

      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className="input"
      />

      <input
        name="code"
        type="text"
        inputMode="numeric"
        pattern="\d{6}"
        placeholder="6-digit code"
        required
        className="input"
      />

      <button type="submit" className="btn-primary">
        Verify
      </button>

      {state?.success === false && (
        <p className="text-red-500">{state.error}</p>
      )}

      {state?.success === true && (
        <p className="text-green-600">Email verified successfully</p>
      )}
    </form>
  );
}
