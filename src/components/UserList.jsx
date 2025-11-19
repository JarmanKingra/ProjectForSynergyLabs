import { useEffect, useState } from "react";
import { api } from "../api";
import Loader from "./Loader";
import { Link } from "react-router-dom";
import tableStyles from "../styles/table.module.css";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get("/");

        const apiUsers = res.data || [];
        const created = JSON.parse(localStorage.getItem("users")) || [];
        const updates = JSON.parse(localStorage.getItem("userUpdates")) || {};
        const deleted = JSON.parse(localStorage.getItem("deletedIds")) || [];

        const mergedApi = apiUsers
          .filter((u) => !deleted.includes(u.id))
          .map((u) => (updates[u.id] ? { ...u, ...updates[u.id] } : u));

        const mergedCreated = created.filter((u) => !deleted.includes(u.id));

        setUsers([...mergedApi, ...mergedCreated]);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users");
      }
      setLoading(false);
    }
    fetchUsers();
  }, []);

  async function handleDelete(id) {
    try {
      await api.delete(`/${id}`);

      const created = JSON.parse(localStorage.getItem("users")) || [];
      const createdIndex = created.findIndex((u) => u.id === id);

      if (createdIndex > -1) {
        created.splice(createdIndex, 1);
        localStorage.setItem("users", JSON.stringify(created));
      } else {
        const deleted = JSON.parse(localStorage.getItem("deletedIds")) || [];
        if (!deleted.includes(id)) {
          deleted.push(id);
          localStorage.setItem("deletedIds", JSON.stringify(deleted));
        }

        const updates = JSON.parse(localStorage.getItem("userUpdates")) || {};
        if (updates[id]) {
          delete updates[id];
          localStorage.setItem("userUpdates", JSON.stringify(updates));
        }
      }

      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  }

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <div className={tableStyles.headerRow || tableStyles.actions}>
        <h2>User List</h2>
        <Link className={tableStyles.btnEdit || tableStyles.createBtn} to="/create">
          + Add User
        </Link>
      </div>

      <div className={tableStyles.tableWrapper}>
        <table className={tableStyles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td data-label="Name">{u.name}</td>
                <td data-label="Email">{u.email}</td>
                <td data-label="Phone">{u.phone}</td>

                <td>
                  <Link className={tableStyles.btnEdit} to={`/edit/${u.id}`}>
                    Edit
                  </Link>

                  <button
                    className={tableStyles.btnDelete}
                    onClick={() => handleDelete(u.id)}
                  >
                    Delete
                  </button>

                  <Link className={tableStyles.btnEdit} to={`/user/${u.id}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
