import Image from "next/image";

export function CardItem() {
  return (
    <div className="">
      <div className="badge">eco</div>
      <Image src="/images/logo.jpg" alt="Logo" width={200} height={200} />
      <div className="flex justify-between">
        <div className="grow-1">
          <label htmlFor="">Sabrina</label>
          <span>220$</span>
        </div>
        <button className="shrink-1 grow-1 basis-40">View more</button>
      </div>
    </div>
  );
}
