import Image from "next/image";

export function CollectionItem() {
  return (
    <div className="">
      <div className="absolute">
        <Image src="/images/logo.jpg" alt="Logo" width={200} height={200} />
      </div>
      <button>Spring Vibes</button>
    </div>
  );
}
