import { gql } from "../generated";

export const SEARCH_PRODUCT_BY_CATEGORY = gql(`
  query SearchProducts {
    products(category: "electronics") {
      _id
      productId
      category
      tags
      images
      createdAt
    }
  }
`);
