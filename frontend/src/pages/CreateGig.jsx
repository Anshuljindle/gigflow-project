import { useState } from "react";
import api from "../api";

export default function CreateGig() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/gigs", {
        ...form,
        status: "open"
      });
      alert("Gig created successfully");
      setForm({ title: "", description: "", budget: "" });
    } catch (err) {
      alert("Error creating gig");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Create Gig</h2>

      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Budget"
        value={form.budget}
        onChange={(e) => setForm({ ...form, budget: e.target.value })}
      />

      <button className="bg-purple-600 text-white px-4 py-2">
        Create Gig
      </button>
    </form>
  );
}
