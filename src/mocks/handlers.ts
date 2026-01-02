import { authHandlers } from "./auth";
import { productHandlers } from "./product";
import { registerHandlers } from "./register";

export const handlers = [
  ...productHandlers,
  ...authHandlers,
  ...registerHandlers,
];
