import { http, HttpResponse } from "msw";

export const registerHandlers = [
  http.post("http://localhost:3002/api/auth/register", async ({ request }) => {
    await request.json();

    return HttpResponse.json({ status: 201 });
  }),
];
