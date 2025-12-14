/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      id\n      name\n      description\n      price\n      salePrice\n      sku\n      metadataId\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateProductDocument,
    "\n    mutation DeleteProduct($id: String!) {\n        deleteProduct(id: $id)\n    }\n": typeof types.DeleteProductDocument,
    "\n  query GetProductFull($id: String!) {\n    productFull(id: $id) {\n      product {\n        id\n        name\n        description\n        price\n        salePrice\n        sku\n        createdAt\n        updatedAt\n      }\n      metadata {\n        _id\n        productId\n        category\n        tags\n        images\n        attributes\n        stockInfo\n        extra\n        createdAt\n        updatedAt\n      }\n    }\n  }\n": typeof types.GetProductFullDocument,
    "\n  query SearchProducts {\n    products(category: \"electronics\") {\n      _id\n      productId\n      category\n      tags\n      images\n      createdAt\n    }\n  }\n": typeof types.SearchProductsDocument,
    "\n  query VerifyProductDeleted($id: String!) {\n    productFull(id: $id) {\n        product {\n            id\n            name\n        }\n        metadata {\n            _id\n        }\n    }\n  }\n": typeof types.VerifyProductDeletedDocument,
};
const documents: Documents = {
    "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      id\n      name\n      description\n      price\n      salePrice\n      sku\n      metadataId\n      createdAt\n      updatedAt\n    }\n  }\n": types.CreateProductDocument,
    "\n    mutation DeleteProduct($id: String!) {\n        deleteProduct(id: $id)\n    }\n": types.DeleteProductDocument,
    "\n  query GetProductFull($id: String!) {\n    productFull(id: $id) {\n      product {\n        id\n        name\n        description\n        price\n        salePrice\n        sku\n        createdAt\n        updatedAt\n      }\n      metadata {\n        _id\n        productId\n        category\n        tags\n        images\n        attributes\n        stockInfo\n        extra\n        createdAt\n        updatedAt\n      }\n    }\n  }\n": types.GetProductFullDocument,
    "\n  query SearchProducts {\n    products(category: \"electronics\") {\n      _id\n      productId\n      category\n      tags\n      images\n      createdAt\n    }\n  }\n": types.SearchProductsDocument,
    "\n  query VerifyProductDeleted($id: String!) {\n    productFull(id: $id) {\n        product {\n            id\n            name\n        }\n        metadata {\n            _id\n        }\n    }\n  }\n": types.VerifyProductDeletedDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      id\n      name\n      description\n      price\n      salePrice\n      sku\n      metadataId\n      createdAt\n      updatedAt\n    }\n  }\n"): (typeof documents)["\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      id\n      name\n      description\n      price\n      salePrice\n      sku\n      metadataId\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n    mutation DeleteProduct($id: String!) {\n        deleteProduct(id: $id)\n    }\n"): (typeof documents)["\n    mutation DeleteProduct($id: String!) {\n        deleteProduct(id: $id)\n    }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetProductFull($id: String!) {\n    productFull(id: $id) {\n      product {\n        id\n        name\n        description\n        price\n        salePrice\n        sku\n        createdAt\n        updatedAt\n      }\n      metadata {\n        _id\n        productId\n        category\n        tags\n        images\n        attributes\n        stockInfo\n        extra\n        createdAt\n        updatedAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetProductFull($id: String!) {\n    productFull(id: $id) {\n      product {\n        id\n        name\n        description\n        price\n        salePrice\n        sku\n        createdAt\n        updatedAt\n      }\n      metadata {\n        _id\n        productId\n        category\n        tags\n        images\n        attributes\n        stockInfo\n        extra\n        createdAt\n        updatedAt\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query SearchProducts {\n    products(category: \"electronics\") {\n      _id\n      productId\n      category\n      tags\n      images\n      createdAt\n    }\n  }\n"): (typeof documents)["\n  query SearchProducts {\n    products(category: \"electronics\") {\n      _id\n      productId\n      category\n      tags\n      images\n      createdAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query VerifyProductDeleted($id: String!) {\n    productFull(id: $id) {\n        product {\n            id\n            name\n        }\n        metadata {\n            _id\n        }\n    }\n  }\n"): (typeof documents)["\n  query VerifyProductDeleted($id: String!) {\n    productFull(id: $id) {\n        product {\n            id\n            name\n        }\n        metadata {\n            _id\n        }\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;