"use client";

import * as React from "react";
import Link from "next/link";
import TBVArrowCircleIcon from "@/icons/tbv-arrow-circle-right";

function MainMenuItem() {
  return (
    <ul className="animate-in fade-in slide-in-from-top-2 duration-300">
      <li>
        <ul>
          <li className="pb-5 pt-2">
            <Link href="/">Collections</Link>
          </li>
          <li className="pb-5">
            <Link href="/">About</Link>
          </li>
          <li className="pb-5">
            <Link href="/">Review</Link>
          </li>
        </ul>
      </li>
    </ul>
  );
}

export function MainMenu() {
  const [menu, setToggle] = React.useState(false);

  function handleToggleMainMenu() {
    setToggle(!menu);
  }
  return (
    <div className="min-w-52">
      <button
        className="inline-flex items-center gap-2"
        onClick={() => handleToggleMainMenu()}
      >
        <span
          className={`relative flex-grow font-[710] text-[#000] ${menu && "after:bg-tbv-primary text-tbv-primary inline-block translate-x-1 pb-1 font-[710] transition-transform duration-300 ease-out after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-[55%]"}`}
        >
          Explore
        </span>
        {menu && (
          <TBVArrowCircleIcon
            className={`animate-in fade-in duration shrink-0`}
            width={22}
            height={22}
          />
        )}
      </button>
      {menu && <MainMenuItem />}
    </div>
  );
}
