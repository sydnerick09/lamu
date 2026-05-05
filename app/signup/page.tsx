
"use client";
import { useState } from "react";

export default function Signup() {
  const [data, setData] = useState({});

  async function submit() {
    await fetch("/api/signup", {
      method: "POST",
      body: JSON.stringify(data)
    });
    window.location.href = "/assessment";
  }

  return (
    <div>
      <h2>Signup</h2>
      <input placeholder="Username" onChange={e=>setData({...data,username:e.target.value})}/>
      <input placeholder="Phone" onChange={e=>setData({...data,phone:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={submit}>Create</button>
    </div>
  );
}
