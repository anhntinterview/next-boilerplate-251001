import { authHandlers } from "./auth";
import { productHandlers } from "./product";

export const handlers = [...productHandlers, ...authHandlers];
