import ky from "ky";

export const http = ky.create({
  credentials: "include",
  throwHttpErrors: false,
  timeout: 10_000,
  retry: {
    limit: 2,
    methods: ["post"],
  },
  hooks: {
    beforeRequest: [
      (req) => {
        req.headers.set("x-app", "nextjs-ssre-web");
      },
    ],
  },
});
