import { http } from "../http/ky";

export async function kyFetch(input: RequestInfo, init?: RequestInit) {
  console.log("kyFetch input:", input);
  if (input instanceof Request) {
    const response = await http(input.url, {
      method: input.method,
      body: init?.body ?? input.body,
      headers: {
        ...Object.fromEntries(input.headers.entries()),
        ...init?.headers,
      },
    });

    return new Response(await response.arrayBuffer(), {
      status: response.status,
      headers: response.headers,
    });
  }

  const response = await http(input, init);

  return new Response(await response.arrayBuffer(), {
    status: response.status,
    headers: response.headers,
  });
}
