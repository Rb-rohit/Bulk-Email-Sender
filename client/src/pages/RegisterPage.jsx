import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {registerUser} from "../services/authService";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);

      alert(
        "Registration Successful"
      );

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          "Registration Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 p-6 rounded-xl w-96"
      >
        <h2 className="text-2xl text-lime-400 mb-4">
          Register
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
          className="w-full p-3 mb-3 bg-zinc-800 rounded text-white"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          className="w-full p-3 mb-3 bg-zinc-800 rounded text-white"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          className="w-full p-3 mb-4 bg-zinc-800 rounded text-white"
        />

        <button className="w-full bg-lime-400 text-black py-3 rounded">
          Register
        </button>
      </form>
    </div>
  );
}