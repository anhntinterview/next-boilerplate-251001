import { executeGraphql } from "@/lib/graphql-client";
import {
  GetProductFullDocument,
  GetProductFullQuery,
} from "@/services/graphql/generated/graphql";

type ProductPageProps = {
  productId: string;
};

export default async function GetProductFull(props: ProductPageProps) {
  const data = await executeGraphql<GetProductFullQuery>(
    GetProductFullDocument,
    { id: props.productId },
  );

  const product = data.productFull?.product;

  return (
    <div>
      <h1>{product?.name}</h1>
    </div>
  );
}
