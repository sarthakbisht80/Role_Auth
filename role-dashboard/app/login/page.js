"use client";

import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const data = await res.json();

    localStorage.setItem("token", data.token);

  
    if (data.role === "SUPER_ADMIN") {
      window.location.href = "/dashboard/super-admin";
    } else if (data.role === "ADMIN") {
      window.location.href = "/dashboard/admin";
    } else {
      window.location.href = "/dashboard/user";
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setForm({...form, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={(e) => setForm({...form, password: e.target.value})} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}