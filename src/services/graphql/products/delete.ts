import { gql } from "../generated";

export const DELETE_PRODUCT_MUTATION = gql(`
    mutation DeleteProduct($id: String!) {
        deleteProduct(id: $id)
    }
`);
