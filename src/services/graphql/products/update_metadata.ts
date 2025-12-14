import { gql } from "../generated";

export const UPDATE_PRODUCT_METADATA_MUTATION = gql(`
    mutation UpdateProductMetadata(productId: String!, $input: UpdateProductMetadataInput!) {
        updateProductMetadata(productId: $productId, input: $input) {
            _id
            productId
            category
            tags
            images
            attributes
            stockInfo
            updatedAt
        }
    }
`);
