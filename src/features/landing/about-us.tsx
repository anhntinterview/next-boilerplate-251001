import Image from "next/image";

export function AboutUs() {
  return (
    <>
      <div className="grid grid-cols-6 grid-rows-12">
        <div className="col-start-1 col-end-6 row-start-1 row-end-4">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui aperiam
            quisquam expedita laudantium quae unde perferendis distinctio
            inventore nihil placeat. Cupiditate provident culpa tempore
            nesciunt, aspernatur maiores laudantium, quo, commodi sapiente
            aperiam eum aliquam numquam voluptate. Est nesciunt voluptatem iure
            eos, beatae harum, nulla tenetur ab, ipsa reiciendis porro in?
          </p>
        </div>
        <div className="col-start-4 col-end-6 row-start-1 row-end-3">
          <Image src="/images/i1.png" alt="item1" width={200} height={200} />
        </div>
        <div className="col-start-7 col-end-13 row-start-3 row-end-7">
          <Image src="/images/i2.png" alt="item2" width={165} height={165} />
        </div>
        <div className="col-start-5 col-end-13 row-start-3 row-end-7">
          <Image src="/images/i3.png" alt="item3" width={400} height={400} />
        </div>
        <div className="col-start-5 col-end-7 row-start-4 row-end-7">
          <Image src="/images/i4.png" alt="item4" width={170} height={170} />
        </div>
        <div className="col-start-1 col-end-5 row-start-5 row-end-7">
          <Image src="/images/logo.jpg" alt="logo" width={170} height={170} />
        </div>
      </div>
    </>
  );
}
