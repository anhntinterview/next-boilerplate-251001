import { DocumentNode, print } from "graphql";

const API_URL = "http://localhost:3001/graphql";

type Variables = { [key: string]: unknown };

export async function executeGraphql<T>(
  query: DocumentNode,
  variables?: Variables,
): Promise<T> {
  // Convert DocumentNode thành chuỗi GraphQL hợp lệ
  const queryString = print(query); // ⬅️ Using print()

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // "Authorization": `Bearer ${access_token}`,
    },
    body: JSON.stringify({
      query: queryString,
      variables,
    }),
    // cache: 'no-store', // Tắt cache cho Mutation
    // next: { revalidate: 60 }, // Revalidate sau 60 giây cho Query
  });

  const result = await response.json();

  if (result.errors) {
    console.error("GraphQL Errors:", result.errors);
    throw new Error(result.errors[0].message || "GraphQL request failed");
  }

  return result.data as T;
}
