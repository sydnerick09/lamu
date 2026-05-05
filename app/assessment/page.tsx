
"use client";
import { useState } from "react";

export default function Assessment() {
  const [ans,setAns]=useState("");
  return (
    <div>
      <h2>Fix spelling</h2>
      <p>neccessary</p>
      <input onChange={e=>setAns(e.target.value)}/>
      {ans==="necessary" && <a href="/bonus">Continue to Dashboard</a>}
    </div>
  );
}
