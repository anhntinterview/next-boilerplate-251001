"use client";

import * as React from "react";
import Image from "next/image";
import { MainMenu } from "../tbv-shell/main-menu";

export function TopHeader() {
  return (
    <>
      <div className="flex w-full justify-between">
        <MainMenu />
        <div className="logo">
          <Image src="/images/logo.jpg" alt="Logo" width={200} height={200} />
        </div>
        <div className="">
          <input type="text" placeholder="Search..." />
        </div>
      </div>
      <div className="hero">
        <div className="heroimg"></div>
        <div className="flex">
          <div className="">
            <h2>About us</h2>
            <h3>What we do</h3>
          </div>
          <div className="">
            <h3>
              Each Hush brand bag is the perfect combination of creativity and
              practically
            </h3>
            <button>Learn more</button>
          </div>
        </div>
      </div>
    </>
  );
}
