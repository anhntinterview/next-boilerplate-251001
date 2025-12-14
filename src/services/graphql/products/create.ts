// Import từ folder generated (QUAN TRỌNG)
import { gql } from "../generated";

// Khai báo Mutation với biến $input
// CreateProductInput! là tên Type trong Schema của bạn (có thể là CreateProductInput, hãy kiểm tra file schema.graphql)
export const CREATE_PRODUCT_MUTATION = gql(`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      name
      description
      price
      salePrice
      sku
      metadataId
      createdAt
      updatedAt
    }
  }
`);
