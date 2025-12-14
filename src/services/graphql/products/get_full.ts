import { gql } from "../generated";

export const GET_FULL_PRODUCTS = gql(`
  query GetProductFull($id: String!) {
    productFull(id: $id) {
      product {
        id
        name
        description
        price
        salePrice
        sku
        createdAt
        updatedAt
      }
      metadata {
        _id
        productId
        category
        tags
        images
        attributes
        stockInfo
        extra
        createdAt
        updatedAt
      }
    }
  }
`);
