import React, { useState } from "react";

export default function OrderPage() {
  const [form, setForm] = useState({ name: "", email: "", model: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order submitted for ${form.model} by ${form.name}`);
    setForm({ name: "", email: "", model: "" });
  };

  return (
    <div className="pt-24 px-6 md:px-20 min-h-screen flex flex-col items-center text-gray-800">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-10 drop-shadow-lg">
        Reserve Your <span className="text-sky-500">SkyDrive</span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg w-full mx-auto bg-white/90 backdrop-blur-xl border border-sky-200 p-8 rounded-3xl shadow-2xl shadow-sky-400/30 space-y-6 hover:shadow-sky-400/50 transition-shadow duration-500"
      >
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 bg-white text-gray-900 border border-sky-200 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 focus:shadow-lg backdrop-blur-sm transition duration-300"
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 bg-white text-gray-900 border border-sky-200 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 focus:shadow-lg backdrop-blur-sm transition duration-300"
          required
        />
        <input
          type="text"
          placeholder="Car Model"
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
          className="w-full px-4 py-3 bg-white text-gray-900 border border-sky-200 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 focus:shadow-lg backdrop-blur-sm transition duration-300"
          required
        />
          <input
          type="text"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full px-4 py-3 bg-white text-gray-900 border border-sky-200 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 focus:shadow-lg backdrop-blur-sm transition duration-300"
          required
        />
        <input
          type="text"
          placeholder="Contact Number"
          value={form.contactNumber}
          onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
          className="w-full px-4 py-3 bg-white text-gray-900 border border-sky-200 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 focus:shadow-lg backdrop-blur-sm transition duration-300"
          required
        />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-3 rounded-xl font-semibold hover:scale-105 hover:shadow-2xl hover:shadow-sky-400/50 transition transform duration-300"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
}
