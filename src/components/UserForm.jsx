import { useEffect, useState } from "react";
import { api } from "../api";
import { useNavigate, useParams } from "react-router-dom";
import formStyles from "../styles/form.module.css";

export default function UserForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

 useEffect(() => {
  if (isEditMode) {
    async function fetchUser() {
      const created = JSON.parse(localStorage.getItem("users")) || [];
      const foundCreated = created.find((u) => String(u.id) === String(id));

      if (foundCreated) {
        setForm({
          name: foundCreated.name,
          email: foundCreated.email,
          phone: foundCreated.phone,
        });
        return;
      }

      try {
        const res = await api.get(`/${id}`);
        setForm({
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone,
        });
      } catch (err) {
        console.error("Edit user fetch failed:", err);
      }
    }

    fetchUser();
  }
}, [id]);


  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

 async function handleSubmit(e) {
  e.preventDefault();

  try {
    const created = JSON.parse(localStorage.getItem("users")) || [];
    const createdIndex = created.findIndex((u) => u.id === Number(id));

    if (isEditMode) {

      if (createdIndex > -1) {
        created[createdIndex] = { ...created[createdIndex], ...form };
        localStorage.setItem("users", JSON.stringify(created));
      } else {
        await api.put(`/${id}`, form);

        const updates = JSON.parse(localStorage.getItem("userUpdates")) || {};
        updates[Number(id)] = { ...form, id: Number(id) };
        localStorage.setItem("userUpdates", JSON.stringify(updates));
      }
    }

    else {
      const newUser = { ...form, id: Date.now() };
      const stored = JSON.parse(localStorage.getItem("users")) || [];
      stored.push(newUser);
      localStorage.setItem("users", JSON.stringify(stored));
    }

    navigate("/");
  } catch (err) {
    console.error(err);
    alert("Failed to save user");
  }
}


  return (
    <div className={formStyles.formContainer}>
      <h2>{isEditMode ? "Edit User" : "Create User"}</h2>

      <form className={formStyles.inputGroup} onSubmit={handleSubmit}>
        <input
          className={formStyles.input}
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className={formStyles.input}
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className={formStyles.input}
          name="phone"
          type="text"
          pattern="\d{10}"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <button type="submit" className={formStyles.btnSubmit}>
          {isEditMode ? "Update User" : "Create User"}
        </button>
      </form>
    </div>
  );
}
