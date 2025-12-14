import { gql } from "../generated";

export const UPDATE_PRODUCT_MUTATION = gql(`
    mutation UpdateProduct(id: String!, $input: MutationUpdateProductArgs!) {
        updateProductMetadata(id: $id, input: $input) {
            id
            name
            price
            salePrice
            description
            updatedAt
        }
    }
`);
