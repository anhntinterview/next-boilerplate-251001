import { http } from "../http/ky";

export async function kyFetch(input: RequestInfo, init?: RequestInit) {
  const response = await http(input.toString(), {
    ...init,
    headers: {
      ...init?.headers,
    },
  });

  return new Response(await response.arrayBuffer(), {
    status: response.status,
    headers: response.headers,
  });
}
