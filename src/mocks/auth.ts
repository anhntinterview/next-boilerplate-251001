import { http, HttpResponse } from "msw";

export const authHandlers = [
  http.get("http://localhost:3002/api/auth/me", ({ request }) => {
    // Can inspect cookie / header (if need)
    // const cookie = request.headers.get("cookie");

    return HttpResponse.json({
      accountId: "mock-account-id",
      email: "mock.user@example.com",
      roles: ["user"],
      permissions: ["product:read", "user:read", "report:read"],
    });
  }),
];
