export type RegisterState =
  | { success: true }
  | { success: false; error: string };
