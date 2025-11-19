import { useEffect, useState } from "react";
import { api } from "../api";
import { useParams, Link } from "react-router-dom";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchUser() {
      const created = JSON.parse(localStorage.getItem("users")) || [];
      const updates = JSON.parse(localStorage.getItem("userUpdates")) || {};
      const deleted = JSON.parse(localStorage.getItem("deletedIds")) || [];

      if (deleted.includes(Number(id))) {
        setUser(null);
        return;
      }

      const found = created.find((u) => String(u.id) === String(id));
      if (found) {
        setUser(found);
        return;
      }

      try {
        const res = await api.get(`/${id}`);
        const apiUser = res.data;
        const updated = updates[Number(id)] ? { ...apiUser, ...updates[Number(id)] } : apiUser;
        setUser(updated);
      } catch (err) {
        console.error(err);
        setUser(null);
      }
    }
    fetchUser();
  }, [id]);

  if (!user) return <p style={{ margin: 20 }}>Loading or user not found...</p>;

  return (
    <div style={{ margin: "20px" }}>
      <h2>User Details</h2>
      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>

      <Link to="/">Back</Link>
    </div>
  );
}

