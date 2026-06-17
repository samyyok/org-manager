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
  }

  return (<div className="flex flex-row rounded-sm bg-white " onClick={handleClick}>
    <img src={imgUrl} alt={name} width={18} height={18} />
    <label> {name} </label>
  </div>)
}
