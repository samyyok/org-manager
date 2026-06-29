"use client";

import { useState } from "react";

type OrgCardProps = {
  name : string;
  imgUrl : string
}

export default function OrgCard({name, imgUrl} : OrgCardProps) {

  const [click, setClick] = useState(false);

  function handleClick(){
    setClick(!click);
    console.log(click);
  }

  return (<div className="flex max-w-screen flex-row rounded-[30] bg-white px-4 py-6 gap-3 items-center cursor-pointer shadow-sm" onClick={handleClick}>
    <img src={imgUrl} alt={name} width={44} height={44} className="rounded-full" />
    <label> {name} </label>
  </div>)
}
