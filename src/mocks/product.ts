import { graphql, HttpResponse } from "msw";
import { GetProductFullQuery } from "@/services/graphql/generated/graphql";
import { faker } from "./faker";

export const products: Array<NonNullable<GetProductFullQuery["productFull"]>> =
  Array.from({ length: 10 }, (_, index) => {
    return {
      __typename: `ProductFull`,
      product: {
        __typename: `Product`,
        id: String(index),
        name: faker.person.fullName(),
        description: faker.lorem.paragraphs({ min: 1, max: 3 }, "<br>"),
        price: faker.number.int({ min: 1, max: 99 }),
        salePrice: faker.number.int({ min: 1, max: 50 }),
        sku: faker.string.hexadecimal({ length: 5 }),
        createdAt: "2025-12-03T11:13:34.139+00:00",
        updatedAt: "2025-12-03T11:13:34.139+00:00",
      },
      metadata: {
        __typename: `ProductMetadataGQL`,
        _id: String(index),
        productId: String(index),
        category: "fashion",
        tags: ["popular", "limited"],
        images: [
          "https://picsum.photos/seed/65sQ2A/2807/2760",
          "https://picsum.photos/seed/TLyewl6m/3407/2701",
          "https://loremflickr.com/808/3407?lock=7877530823132033",
          "https://loremflickr.com/594/3712?lock=5384270737256834",
        ],
        attributes: `{
          color: "green",
          size: "L",
          weight: 637,
        }`,
        stockInfo: `{
          quantity: 119,
          warehouse: "A2",
        }`,
        extra: `{
          notes: "Cedo deprecator nesciunt conor bardus amor beatus ullus.",
        }`,
        createdAt: "2025-12-03T11:13:34.139+00:00",
        updatedAt: "2025-12-03T11:13:34.139+00:00",
      },
    };
  });

export const productHandlers = [
  graphql.query<GetProductFullQuery>("GetProducts", ({ variables }) => {
    const productFull = products.find(
      (item) => item.product?.id === variables.productId,
    );
    if (!productFull) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json({ data: { productFull } });
  }),
];
