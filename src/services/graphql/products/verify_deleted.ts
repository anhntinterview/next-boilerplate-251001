import { gql } from "../generated";

export const VERIFY_PRODUCT_DELETED_QUERY = gql(`
  query VerifyProductDeleted($id: String!) {
    productFull(id: $id) {
        product {
            id
            name
        }
        metadata {
            _id
        }
    }
  }
`);
