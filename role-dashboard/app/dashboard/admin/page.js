"use client"; // VERY IMPORTANT (because we use localStorage)

import { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // 👇 WRITE YOUR FETCH CODE HERE
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("/api/user", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setUsers(data);
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      {users.map((u) => (
        <p key={u._id}>{u.name}</p>
      ))}
    </div>
  );
}