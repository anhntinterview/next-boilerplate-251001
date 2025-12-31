import createClient from "openapi-fetch";
import { kyFetch } from "./fetcher";
import type { paths } from "./schema"; // generated OpenAPI types

export const api = createClient<paths>({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  fetch: kyFetch, // custom ky fetch
});
