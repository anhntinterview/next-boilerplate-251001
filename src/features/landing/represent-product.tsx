import { CardItem } from "./card-item";

export default function RepresentProducts() {
  return (
    <div className="relative">
      <h1>
        {`Blogger's Choice ${(<strong>new arrivals</strong>)} Bestsellers`}
      </h1>
      <div className="flex">
        <CardItem />
        <CardItem />
        <CardItem />
      </div>
    </div>
  );
}
