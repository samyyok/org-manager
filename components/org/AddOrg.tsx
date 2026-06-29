"use client";

import { useState } from "react";

type AddOrgProps = {
  name : string;
}

export default function AddOrg({name} : AddOrgProps) {

  const [click, setClick] = useState(false);

  function handleClick(){
    setClick(!click); 
    console.log("The user wants to add an org " + click);
  }

  return (<div className="flex max-w-screen flex-row rounded-[30] bg-white px-4 py-6 gap-3 items-center cursor-pointer shadow-sm" onClick={handleClick}>
    <img src="/logos/add_icon.svg" alt="add" width={44} height={44} className="rounded-full" />
    <label> {name} </label>
  </div>)
}